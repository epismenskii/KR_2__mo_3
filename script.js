const products = [
  {
    id: 1,
    name: "iPhone 13",
    image: "https://asiastore.kg/image/cache/catalog/iphone/iphone13/iphone_13_q421_pink_pdp_image_position-11a__ww-ru-1200x1200.jpg",
    price: 900,
    description: "Смартфон Apple",
    rating: 4.8
  },
  {
    id: 2,
    name: "Samsung Galaxy S21",
    image: "https://www.myphone.kg/cache/files/16575.png_w800_h800_resize.png?t=1773670953",
    price: 850,
    description: "Флагман Samsung",
    rating: 4.7
  },
  {
    id: 3,
    name: "Xiaomi Redmi Note",
    image: "https://afm.kg/d/xiaomi_redmi_note_14_sinij_globall.jpg",
    price: 400,
    description: "Бюджетный смартфон",
    rating: 4.4
  },
  {
    id: 4,
    name: "MacBook Air",
    image: "https://asiastore.kg/image/cache/catalog/1newpage/apple/macbook/air/airm3/air15/mba15-m3-midnight-gallery1-202402-450x450.jpeg",
    price: 1200,
    description: "Ноутбук Apple",
    rating: 4.9
  },
  {
    id: 5,
    name: "HP Pavilion",
    image: "https://object.pscloud.io/cms/cms/Photo/img_0_62_2805_3_1.webp",
    price: 700,
    description: "Ноутбук HP",
    rating: 4.3
  },
  {
    id: 6,
    name: "Sony Headphones",
    image: "https://asiastore.kg/image/cache/catalog/1newpage/sony/hm4/wh-12-1200x1200.jpg",
    price: 200,
    description: "Наушники Sony",
    rating: 4.6
  },
  {
    id: 7,
    name: "Apple Watch",
    image: "https://login.kg/image/cache/catalog/new/Aksessuary/Apple/Chasy/Watch%2010/102-500x400.jpg",
    price: 500,
    description: "Умные часы",
    rating: 4.7
  },
  {
    id: 8,
    name: "iPad",
    image: "https://asiastore.kg/image/cache/catalog/1newpage/apple/ipad/air/air11/71x1cec7ekl._ac_sx679_-450x450.jpg",
    price: 600,
    description: "Планшет Apple",
    rating: 4.8
  },
  {
    id: 9,
    name: "Canon Camera",
    image: "https://asiastore.kg/image/cache/catalog/1newpage/canon/g7xmarkiii/71xfzcqvyil._ac_sl1331_-1200x1200.jpg",
    price: 1000,
    description: "Фотоаппарат",
    rating: 4.5
  },
  {
    id: 10,
    name: "Gaming Mouse",
    image: "https://redragon.ru/public/r/600x600/products/9605/c916452f.webp",
    price: 80,
    description: "Игровая мышь",
    rating: 4.2
  }
];

const getCart = () => JSON.parse(localStorage.getItem("cart")) || [];

const setCart = (cart) => {
  localStorage.setItem("cart", JSON.stringify(cart));
};

const isInCart = (id) => {
  return getCart().some(item => item.id === id);
};

const toggleCart = (product) => {
  let cart = getCart();

  if (isInCart(product.id)) {
    cart = cart.filter(item => item.id !== product.id);
  } else {
    cart.push(product);
  }

  setCart(cart);
  renderProducts();
  updateBadge();
};

const productList = document.getElementById("productList");
const cartBadge = document.getElementById("cartBadge");

const updateBadge = () => {
  cartBadge.textContent = getCart().length;
};



const renderProducts = () => {
  productList.innerHTML = "";

  products.forEach(product => {
    const card = document.createElement("div");
    card.className = "card";

    const inCart = isInCart(product.id);

let buttonClass;
let buttonText;

if (inCart) {
  buttonClass = "remove";
  buttonText = "Убрать из корзины";
} else {
  buttonClass = "add";
  buttonText = "В корзину";
}

    card.innerHTML = `
      <img src="${product.image}" />
      <h3>${product.name}</h3>
      <p>${product.description}</p>
      <p>⭐ ${product.rating}</p>
      <p>$${product.price}</p>
      <button class="${buttonClass}">${buttonText}</button>
    `;

    card.querySelector("button").onclick = () => toggleCart(product);

    productList.appendChild(card);
  });
};


renderProducts();
updateBadge();