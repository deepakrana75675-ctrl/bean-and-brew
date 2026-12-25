
/* BEAN & BREW - MENU SYSTEM */

/* Replace with the cafe's WhatsApp number.
   Include country code, without + or spaces. */

const WHATSAPP_NUMBER = "91XXXXXXXXXX";


/* FOOD MENU */

const foods = [
  {
    name: "Classic Burger",
    category: "Burgers",
    price: 149,
    description: "Fresh vegetables and a juicy patty.",
    image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=600"
  },
  {
    name: "Cheese Burger",
    category: "Burgers",
    price: 179,
    description: "A delicious burger with melted cheese.",
    image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=600" },
  {
    name: "Margherita Pizza",
    category: "Pizza",
    price: 249,
    description: "Classic cheese and fresh tomato.",
    image: "https://images.unsplash.com/photo-1579751626657-72bc17010498?w=600"
  },
  {
    name: "Farmhouse Pizza",
    category: "Pizza",
    price: 299,
    description: "Loaded with fresh garden vegetables.",
    image: "https://images.unsplash.com/photo-1571407970349-bc81e7e96d47?w=600"
  },
  {
    name: "Cold Coffee",
    category: "Drinks",
    price: 99,
    description: "Chilled and creamy coffee.",
    image: "https://images.unsplash.com/photo-1461023058943-07fcbe16d735?w=600"
  },
  {
    name: "Fresh Lemonade",
    category: "Drinks",
    price: 79,
    description: "Refreshing lemon drink.",
    image: "https://images.unsplash.com/photo-1513558161293-cdaf765edfd4?w=600"
  },
  {
    name: "French Fries",
    category: "Snacks",
    price: 119,
    description: "Crispy golden potato fries.",
    image: "https://images.unsplash.com/photo-1573080496219-bb080dd4f877?w=600"
  },
  {
    name: "Chocolate Cake",
    category: "Desserts",
    price: 129,
    description: "Rich and delicious chocolate dessert.",
    image: "https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=600"
  }
];


/* VARIABLES */

let cart = {};
let selectedCategory = "All";
let searchText = "";


/* ELEMENTS */

const menuElement = document.getElementById("menu");
const categoriesElement = document.getElementById("categories");
const searchElement = document.getElementById("search");

const cartItemsElement = document.getElementById("cart-items");
const cartCountElement = document.getElementById("cart-count");
const cartTotalElement = document.getElementById("cart-total");

const floatingCart = document.getElementById("floating-cart");
const floatingCount = document.getElementById("floating-count");
const floatingTotal = document.getElementById("floating-total");


/* CATEGORIES */

function renderCategories() {

  const categories = [
    "All",
    ...new Set(foods.map(food => food.category))
  ];

  categoriesElement.innerHTML = categories.map(category => `
    <button
      class="category-btn ${selectedCategory === category ? "active" : ""}"
      data-category="${category}"
    >
      ${category}
    </button>
  `).join("");

}


/* MENU */

function renderMenu() {

  const filteredFoods = foods
    .map((food, index) => ({ ...food, index }))
    .filter(food => {

      const matchesCategory =
        selectedCategory === "All" ||
        food.category === selectedCategory;

      const matchesSearch =
        food.name.toLowerCase().includes(searchText) ||
        food.category.toLowerCase().includes(searchText) ||
        food.description.toLowerCase().includes(searchText);

      return matchesCategory && matchesSearch;

    });


  if (filteredFoods.length === 0) {

    menuElement.innerHTML = `
      <p class="empty-message">
        No items found. Try another search.
      </p>
    `;

    return;
  }


  menuElement.innerHTML = filteredFoods.map(food => `

    <article class="menu-card">

      <div class="menu-image">
        <img
          src="${food.image}"
          alt="${food.name}"
          loading="lazy"
        >
      </div>

      <div class="menu-content">

        <h3>${food.name}</h3>

        <p class="menu-description">
          ${food.description}
        </p>

        <div class="menu-bottom">

          <span class="menu-price">
            ₹${food.price}
          </span>

          <button
            class="add-btn"
            data-menu-action="add"
            data-index="${food.index}"
          >
            + Add
          </button>

        </div>

      </div>

    </article>

  `).join("");

}


/* ADD TO CART */

function addToCart(index) {

  cart[index] = (cart[index] || 0) + 1;

  updateDisplay();

}


/* CHANGE QUANTITY */

function changeQuantity(index, amount) {

  if (!cart[index]) return;

  cart[index] += amount;

  if (cart[index] <= 0) {
    delete cart[index];
  }

  updateDisplay();

}


/* CART TOTAL */

function getCartDetails() {

  let totalItems = 0;
  let totalPrice = 0;

  Object.keys(cart).forEach(key => {

    const index = Number(key);
    const quantity = cart[index];

    totalItems += quantity;
    totalPrice += foods[index].price * quantity;

  });

  return {
    totalItems,
    totalPrice
  };

}


/* RENDER CART */

function renderCart() {

  const entries = Object.entries(cart);

  if (entries.length === 0) {

    cartItemsElement.innerHTML = `
      <p class="empty-cart">
        Your cart is empty. Add something delicious!
      </p>
    `;

  } else {

    cartItemsElement.innerHTML = entries.map(([key, quantity]) => {

      const index = Number(key);
      const food = foods[index];

      return `

        <div class="cart-item">

          <div class="cart-item-info">

            <strong>${food.name}</strong>

            <span>
              ₹${food.price} × ${quantity}
            </span>

          </div>

          <div class="quantity-controls">

            <button
              data-cart-action="decrease"
              data-index="${index}"
              aria-label="Decrease quantity"
            >−</button>

            <span>${quantity}</span>

            <button
              data-cart-action="increase"
              data-index="${index}"
              aria-label="Increase quantity"
            >+</button>

          </div>

        </div>

      `;

    }).join("");

  }


  const details = getCartDetails();

  cartCountElement.textContent = details.totalItems;
  cartTotalElement.textContent = details.totalPrice;

}


/* UPDATE EVERYTHING */

function updateDisplay() {

  const details = getCartDetails();

  renderCart();

  floatingCount.textContent =
    `${details.totalItems} ${details.totalItems === 1 ? "item" : "items"}`;

  floatingTotal.textContent = `₹${details.totalPrice}`;

  floatingCart.style.display =
    details.totalItems > 0 ? "flex" : "none";

}


/* CATEGORY CLICK */

categoriesElement.addEventListener("click", function(event) {

  const button = event.target.closest("[data-category]");

  if (!button) return;

  selectedCategory = button.dataset.category;

  renderCategories();
  renderMenu();

});


/* MENU BUTTON CLICK */

menuElement.addEventListener("click", function(event) {

  const button = event.target.closest("[data-menu-action]");

  if (!button) return;

  const index = Number(button.dataset.index);

  addToCart(index);

});


/* CART BUTTON CLICK */

cartItemsElement.addEventListener("click", function(event) {

  const button = event.target.closest("[data-cart-action]");

  if (!button) return;

  const index = Number(button.dataset.index);

  if (button.dataset.cartAction === "increase") {
    changeQuantity(index, 1);
  }

  if (button.dataset.cartAction === "decrease") {
    changeQuantity(index, -1);
  }

});


/* SEARCH */

searchElement.addEventListener("input", function() {

  searchText = searchElement.value.trim().toLowerCase();

  renderMenu();

});


/* FLOATING CART BUTTON */

document.getElementById("view-cart-btn")
  .addEventListener("click", function() {

    document.getElementById("cart-section")
      .scrollIntoView({
        behavior: "smooth",
        block: "start"
      });

  });


/* WHATSAPP ORDER */

document.getElementById("order-btn")
  .addEventListener("click", function() {

    const details = getCartDetails();

    const customerName =
      document.getElementById("customer-name").value.trim();

    const tableNumber =
      document.getElementById("table-number").value.trim();

    if (details.totalItems === 0) {
      alert("Please add something to your cart first.");
      return;
    }

    if (!customerName || !tableNumber) {
      alert("Please enter your name and table number.");
      return;
    }

    if (!/^\d{10,15}$/.test(WHATSAPP_NUMBER)) {
      alert("Please add a valid cafe WhatsApp number in script.js.");
      return;
    }


    let message = `Hello Bean & Brew!\n\n`;
    message += `I would like to place an order.\n\n`;
    message += `Customer: ${customerName}\n`;
    message += `Table: ${tableNumber}\n\n`;
    message += `ORDER DETAILS:\n`;


    Object.entries(cart).forEach(([key, quantity]) => {

      const food = foods[Number(key)];

      message += `${food.name} × ${quantity} = ₹${food.price * quantity}\n`;

    });


    message += `\nTotal: ₹${details.totalPrice}`;
    message += `\n\nThank you!`;


    const whatsappURL =
      `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;

    window.open(whatsappURL, "_blank");

  });


/* INITIAL SETUP */

renderCategories();
renderMenu();
updateDisplay();
