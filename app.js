const productList = document.querySelector("#product-list");
const cartCount = document.querySelector("#cart-count");
const productImages = {
  P01: "./images/mug_photo.png",
  P02: "./images/pouch_photo.png",
  P03: "./images/note_photo.png",
};

function createProductCard(product, index) {
  const card = document.createElement("article");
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
  addButton.textContent = "장바구니 담기";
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
      throw new Error("상품 목록 형식이 올바르지 않습니다.");
    }

    productList.replaceChildren(
      ...products.map((product, index) => createProductCard(product, index)),
    );
  } catch (error) {
    const message = document.createElement("p");
    message.className = "error-message";
    message.textContent =
      error instanceof Error ? error.message : "상품 목록을 불러오지 못했습니다.";
    productList.replaceChildren(message);
    console.error("상품 목록을 표시하는 중 오류가 발생했습니다.", error);
  }
}

loadProducts();
