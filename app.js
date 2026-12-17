import { addItem, removeItem, setQuantity, summarize } from "./cart.js";
import { filterProducts } from "./search.js";
import { loadCart, saveCart } from "./storage.js";

const productList = document.querySelector("#products");
const cartCount = document.querySelector("#cart-count");
const cartList = document.querySelector("#cart");
const summary = document.querySelector("#summary");
const message = document.querySelector("#message");
const count = document.querySelector("#count");
const searchInput = document.querySelector("#search");
const resetButton = document.querySelector("#reset");
const state = { cart: [] };
summary.textContent = "장바구니가 비어 있습니다.";
const productImages = {
  P01: "./images/mug_photo.png",
  P02: "./images/pouch_photo.png",
  P03: "./images/note_photo.png",
};

function createProductCard(product, index, onAdd) {
  const card = document.createElement("li");
  card.className = "product-card";

  const artwork = document.createElement("div");
  artwork.className = "product-art";

  const number = document.createElement("span");
  number.className = "product-number";
  number.textContent = `NO. 0${index + 1}`;

  const image = document.createElement("img");
  image.className = "product-image";
  image.src = productImages[product.id];
  image.alt = `${product.name} 상품 사진`;
  image.loading = "lazy";
  artwork.append(number, image);

  const details = document.createElement("div");
  details.className = "product-details";

  const text = document.createElement("div");
  const name = document.createElement("h3");
  name.className = "product-name";
  name.textContent = product.name;

  const price = document.createElement("p");
  price.className = "product-price";
  price.textContent = `${product.price.toLocaleString("ko-KR")}원`;
  text.append(name, price);

  const addButton = document.createElement("button");
  addButton.className = "add-button";
  addButton.type = "button";
  addButton.textContent = `${product.name} 담기`;
  addButton.setAttribute("aria-label", `${product.name} 장바구니 담기`);
  addButton.addEventListener("click", onAdd);

  details.append(text, addButton);
  card.append(artwork, details);
  return card;
}

function renderProducts(products, onAdd) {
  productList.replaceChildren(
    ...products.map((product, index) =>
      createProductCard(product, index, () => onAdd(product.id)),
    ),
  );
  count.textContent = `상품 ${products.length}개`;
}

function renderCart(products, update) {
  const rows = state.cart.map((item) => {
    const product = products.find((candidate) => candidate.id === item.productId);
    if (!product) {
      throw new Error(`장바구니 상품을 찾을 수 없습니다: ${item.productId}`);
    }

    const row = document.createElement("li");
    const name = document.createElement("span");
    name.textContent = product.name;

    const price = document.createElement("span");
    price.textContent = `${product.price.toLocaleString("ko-KR")}원`;

    const quantityId = `cart-quantity-${product.id}`;
    const quantityLabel = document.createElement("label");
    quantityLabel.htmlFor = quantityId;
    quantityLabel.textContent = `${product.name} 수량`;

    const quantityInput = document.createElement("input");
    quantityInput.id = quantityId;
    quantityInput.type = "number";
    quantityInput.min = "1";
    quantityInput.max = "99";
    quantityInput.value = String(item.quantity);
    quantityInput.addEventListener("change", () => {
      update(() =>
        setQuantity(state.cart, item.productId, Number(quantityInput.value)),
      );
    });

    const removeButton = document.createElement("button");
    removeButton.className = "add-button";
    removeButton.type = "button";
    removeButton.textContent = `${product.name} 삭제`;
    removeButton.setAttribute("aria-label", `${product.name} 삭제`);
    removeButton.addEventListener("click", () => {
      update(() => removeItem(state.cart, item.productId));
    });

    row.append(name, price, quantityLabel, quantityInput, removeButton);
    return row;
  });

  cartList.replaceChildren(...rows);
  cartCount.textContent = String(state.cart.length);

  const { subtotal, shipping, payable } = summarize(state.cart, products);
  if (state.cart.length === 0) {
    summary.textContent = "장바구니가 비어 있습니다.";
  } else {
    summary.textContent = `소계 ${subtotal.toLocaleString("ko-KR")}원 · 배송비 ${shipping.toLocaleString("ko-KR")}원 · 합계 ${payable.toLocaleString("ko-KR")}원`;
  }
}

async function loadProducts() {
  try {
    const response = await fetch("./products.json");
    if (!response.ok) {
      throw new Error(`상품 목록을 불러오지 못했습니다. (${response.status})`);
    }

    const products = await response.json();
    if (!Array.isArray(products)) {
      productList.replaceChildren();
      count.textContent = "상품 0개";
      message.className = "status-message error-message";
      message.textContent = "상품 데이터 형식이 올바르지 않습니다.";
      return;
    }

    const originalProducts = products.filter(
      (product) =>
        product !== null &&
        typeof product === "object" &&
        Number.isInteger(product.price) &&
        product.price >= 0,
    );
    const restoredCart = loadCart(localStorage, originalProducts);
    state.cart = restoredCart.cart;

    function update(change) {
      try {
        state.cart = change();
      } catch (error) {
        if (!(error instanceof RangeError)) {
          throw error;
        }

        message.className = "status-message error-message";
        message.textContent = `${error.message} (1~99 사이의 정수만 입력할 수 있습니다)`;
        return;
      }

      saveCart(localStorage, state.cart);
      message.className = "status-message";
      message.textContent = "";
      renderCart(originalProducts, update);
    }

    const addToCart = (productId) =>
      update(() => addItem(state.cart, productId, 1));

    searchInput.addEventListener("input", () => {
      const filteredProducts = filterProducts(originalProducts, searchInput.value);

      if (filteredProducts.length === 0) {
        productList.replaceChildren();
        count.textContent = "상품 0개";
        message.className = "status-message";
        message.textContent =
          "검색 결과가 없습니다. 검색 초기화를 눌러 전체 상품을 보세요.";
        return;
      }

      renderProducts(filteredProducts, addToCart);
      message.className = "status-message";
      message.textContent = "";
    });

    resetButton.addEventListener("click", () => {
      searchInput.value = "";
      message.className = "status-message";
      message.textContent = "";

      if (originalProducts.length === 0) {
        productList.replaceChildren();
        count.textContent = "상품 0개";
        message.textContent = "등록된 상품이 없습니다.";
        return;
      }

      renderProducts(originalProducts, addToCart);
    });

    renderCart(originalProducts, update);

    if (originalProducts.length === 0) {
      productList.replaceChildren();
      count.textContent = "상품 0개";
      message.className = "status-message";
      message.textContent = "등록된 상품이 없습니다.";
    } else {
      renderProducts(originalProducts, addToCart);
      message.className = "status-message";
      message.textContent = "";
    }

    if (restoredCart.warning) {
      message.className = "status-message";
      message.textContent = restoredCart.warning;
    }
  } catch (error) {
    productList.replaceChildren();
    count.textContent = "상품 0개";
    message.className = "status-message error-message";
    message.textContent =
      error instanceof Error ? error.message : "상품 목록을 불러오지 못했습니다.";
    console.error("상품 목록을 표시하는 중 오류가 발생했습니다.", error);
  }
}

loadProducts();
