const cartList = document.getElementById("cartList");
const totalCountEl = document.getElementById("totalCount");
const totalPriceEl = document.getElementById("totalPrice");
const cartBadge = document.getElementById("cartBadge");

const getCart = () => JSON.parse(localStorage.getItem("cart")) || [];

const setCart = (cart) => {
  localStorage.setItem("cart", JSON.stringify(cart));
};

const removeFromCart = (id) => {
  const cart = getCart().filter(item => item.id !== id);
  setCart(cart);
  renderCart();
};

const renderCart = () => {
  const cart = getCart();

  cartList.innerHTML = "";
  let totalPrice = 0;

  cart.forEach(product => {
    totalPrice += product.price;

    const card = document.createElement("div");
    card.className = "card";

    card.innerHTML = `
      <img src="${product.image}" />
      <h3>${product.name}</h3>
      <p>${product.description}</p>
      <p>$${product.price}</p>
      <button class="remove">Удалить</button>
    `;

    card.querySelector("button").onclick = () => removeFromCart(product.id);

    cartList.appendChild(card);
  });

  totalCountEl.textContent = cart.length;
  totalPriceEl.textContent = totalPrice;
  cartBadge.textContent = cart.length;
};

document.querySelector(".buy-btn").onclick = () => {
  alert("Успешно куплено");

  localStorage.removeItem("cart");

  renderCart();
};

renderCart();