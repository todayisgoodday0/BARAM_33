const productList = document.querySelector("#products");
const cartCount = document.querySelector("#cart-count");
const message = document.querySelector("#message");
const productImages = {
  P01: "./images/mug_photo.png",
  P02: "./images/pouch_photo.png",
  P03: "./images/note_photo.png",
};

function createProductCard(product, index) {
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
  addButton.addEventListener("click", () => {
    const currentCount = Number(cartCount.textContent);
    cartCount.textContent = String(currentCount + 1);
  });

  details.append(text, addButton);
  card.append(artwork, details);
  return card;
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
      message.className = "status-message error-message";
      message.textContent = "상품 데이터 형식이 올바르지 않습니다.";
      return;
    }

    const validProducts = products.filter(
      (product) =>
        product !== null &&
        typeof product === "object" &&
        Number.isInteger(product.price) &&
        product.price >= 0,
    );

    if (validProducts.length === 0) {
      productList.replaceChildren();
      message.className = "status-message";
      message.textContent = "등록된 상품이 없습니다.";
      return;
    }

    productList.replaceChildren(
      ...validProducts.map((product, index) => createProductCard(product, index)),
    );
    message.className = "status-message";
    message.textContent = "";
  } catch (error) {
    productList.replaceChildren();
    message.className = "status-message error-message";
    message.textContent =
      error instanceof Error ? error.message : "상품 목록을 불러오지 못했습니다.";
    console.error("상품 목록을 표시하는 중 오류가 발생했습니다.", error);
  }
}

loadProducts();
