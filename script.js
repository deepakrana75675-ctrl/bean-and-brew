
// ==========================================
// BEAN & BREW CAFE - MAIN JAVASCRIPT
// ==========================================

// Add the cafe's WhatsApp number here.
// Include country code 91, without + or spaces.
const WHATSAPP_NUMBER = "917295906290";

// ==========================================
// FOOD MENU
// ==========================================

const foods = [
  {
    id: 1,
    name: "Classic Burger",
    category: "Burgers",
    veg: "", // "veg" or "non-veg"
    price: 149,
    description: "Fresh vegetables with a delicious burger patty.",
    emoji: "🍔",
    image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=600"
  },
  {
    id: 2,
    name: "Cheese Burger",
    category: "Burgers",
    veg: "", // "veg" or "non-veg"
    price: 179,
    description: "A juicy burger with melted cheese.",
    emoji: "🍔",
    image: "https://images.unsplash.com/photo-1550547660-d9450f859349?w=600"
  },
  {
    id: 3,
    name: "Margherita Pizza",
    category: "Pizza",
    veg: "", // "veg" or "non-veg"
    price: 249,
    description: "Classic pizza with cheese and fresh basil.",
    emoji: "🍕",
    image: "https://images.unsplash.com/photo-1579751626657-72bc17010498?w=600"
  },
  {
    id: 4,
    name: "Farmhouse Pizza",
    category: "Pizza",
    veg: "", // "veg" or "non-veg"
    price: 299,
    description: "Loaded with fresh vegetables and cheese.",
    emoji: "🍕",
    image: "https://images.unsplash.com/photo-1571407970349-bc81e7e96d47?w=600"
  },
  {
    id: 5,
    name: "Cold Coffee",
    category: "Drinks",
    veg: "", // "veg" or "non-veg"
    price: 99,
    description: "Chilled creamy coffee for a refreshing break.",
    emoji: "☕",
    image: "https://images.unsplash.com/photo-1461023058943-07fcbe16d735?w=600"
  },
  {
    id: 6,
    name: "Fresh Lemonade",
    category: "Drinks",
    veg: "", // "veg" or "non-veg"
    price: 79,
    description: "Freshly prepared lemonade with a citrus twist.",
    emoji: "🍋",
   image: "https://unsplash.com/photos/DTlDH3jF89k/download?force=true&w=600",
  },
  {
    id: 7,
    name: "French Fries",
    category: "Snacks",
    veg: "", // "veg" or "non-veg"
    price: 119,
    description: "Golden crispy fries served fresh.",
    emoji: "🍟",
    image: "https://images.unsplash.com/photo-1573080496219-bb080dd4f877?w=600"
  },
  {
    id: 8,
    name: "Chocolate Cake",
    category: "Desserts",
    veg: "", // "veg" or "non-veg"
    price: 129,
    description: "Rich chocolate cake for your sweet cravings.",
    emoji: "🍰",
    image: "https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=600"
  }
];

// ==========================================
// HTML ELEMENTS
// ==========================================

const menuElement = document.getElementById("menu");
const categoriesElement = document.getElementById("categories");
const searchInput = document.getElementById("search");

const cartItemsElement = document.getElementById("cart-items");
const cartCountElement = document.getElementById("cart-count");
const cartTotalElement = document.getElementById("cart-total");

const floatingCart = document.getElementById("floating-cart");
const floatingCount = document.getElementById("floating-count");
const floatingTotal = document.getElementById("floating-total");

const orderButton = document.getElementById("order-btn");

// ==========================================
// CART DATA
// ==========================================

let cart = [];
try {
  const saved = JSON.parse(localStorage.getItem("bb-cart")) || {};
  if (Date.now() - saved.time < 3 * 60 * 60 * 1000) {
    cart = saved.items.flatMap(({ id, quantity }) => {
      const food = foods.find(item => item.id === id);
      return food && quantity > 0 ? [{ ...food, quantity }] : [];
    });
  }
} catch (e) { cart = []; }

function saveCart() {
  try {
    localStorage.setItem("bb-cart", JSON.stringify({
      time: Date.now(),
      items: cart.map(({ id, quantity }) => ({ id, quantity }))
    }));
  } catch (e) {}
}
let selectedCategory = "All";

// ==========================================
// PRICE FORMAT
// ==========================================

function formatPrice(price) {
  return "₹" + price;
}

// ==========================================
// RENDER CATEGORIES
// ==========================================

function renderCategories() {
  const categories = [
    "All",
    ...new Set(foods.map(food => food.category))
  ];

  categoriesElement.innerHTML = categories.map(category => `
    <button
      class="category-btn ${selectedCategory === category ? "active" : ""}"
      type="button"
      data-category="${category}"
    >
      ${category}
    </button>
  `).join("");
}

// ==========================================
// RENDER FOOD MENU
// ==========================================

function renderMenu() {
  const searchTerm = searchInput.value.toLowerCase().trim();

  const filteredFoods = foods.filter(food => {
    const matchesCategory =
      selectedCategory === "All" ||
      food.category === selectedCategory;

    const matchesSearch =
      food.name.toLowerCase().includes(searchTerm) ||
      food.description.toLowerCase().includes(searchTerm);

    return matchesCategory && matchesSearch;
  });

  if (filteredFoods.length === 0) {
    menuElement.innerHTML = `
      <p class="no-results">
        No matching items found. Try another search.
      </p>
    `;
    return;
  }

  menuElement.innerHTML = filteredFoods.map(food => {
    const cartItem = cart.find(item => item.id === food.id);
    const quantity = cartItem ? cartItem.quantity : 0;

    return `
      <article class="menu-card">

        <div class="menu-image">
          <img
            src="${food.image}"
            alt="${food.name}"
            loading="lazy"
          >
        </div>

        <div class="menu-content">

          ${food.veg ? `<span class="food-tag ${food.veg}">${food.veg === "veg" ? "● Veg" : "▲ Non-veg"}</span>` : ""}
          <h3>${food.name}</h3>

          <p class="menu-description">
            ${food.description}
          </p>

          <div class="menu-bottom">

            <span class="menu-price">
              ${formatPrice(food.price)}
            </span>

            ${
              quantity === 0
              ? `
                <button
                  class="add-btn"
                  type="button"
                  data-add="${food.id}"
                >
                  + Add
                </button>
              `
              : `
                <div class="quantity-controls">

                  <button
                    type="button"
                    data-menu-minus="${food.id}"
                    aria-label="Decrease quantity"
                  >−</button>

                  <span>${quantity}</span>

                  <button
                    type="button"
                    data-menu-plus="${food.id}"
                    aria-label="Increase quantity"
                  >+</button>

                </div>
              `
            }

          </div>

        </div>
      </article>
    `;
  }).join("");

  // Image fallback
  menuElement.querySelectorAll(".menu-image img").forEach(img => {

    img.addEventListener("error", function () {
      const food = filteredFoods.find(
        item => item.name === img.alt
      );

      const fallback = document.createElement("div");
      fallback.className = "image-fallback";

      const emoji = document.createElement("span");
      emoji.textContent = food ? food.emoji : "🍽️";

      const name = document.createElement("small");
      name.textContent = food ? food.name : "Bean & Brew";

      fallback.appendChild(emoji);
      fallback.appendChild(name);

      img.replaceWith(fallback);

    }, { once: true });

  });
}

// ==========================================
// ADD ITEM TO CART
// ==========================================

function addToCart(id) {
  const food = foods.find(item => item.id === id);

  if (!food) return;

  const existingItem = cart.find(item => item.id === id);

  if (existingItem) {
    existingItem.quantity++;
  } else {
    cart.push({
      ...food,
      quantity: 1
    });
  }

  updateDisplay();
}

// ==========================================
// CHANGE ITEM QUANTITY
// ==========================================

function changeQuantity(id, change) {
  const item = cart.find(product => product.id === id);

  if (!item) return;

  item.quantity += change;

  if (item.quantity <= 0) {
    cart = cart.filter(product => product.id !== id);
  }

  updateDisplay();
}

// ==========================================
// CART COUNT
// ==========================================

function getCartCount() {
  return cart.reduce(
    (total, item) => total + item.quantity,
    0
  );
}

// ==========================================
// CART TOTAL
// ==========================================

function getCartTotal() {
  return cart.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  );
}

// ==========================================
// RENDER CART
// ==========================================

function renderCart() {

  if (cart.length === 0) {

    cartItemsElement.innerHTML = `
      <p class="empty-cart">
        Your cart is waiting for something delicious.
      </p>
    `;

  } else {

    cartItemsElement.innerHTML = cart.map(item => `
      <div class="cart-item">

        <div class="cart-item-info">
          <h4>${item.name}</h4>
          <p>${formatPrice(item.price)} each</p>
        </div>

        <div class="quantity-controls">

          <button
            type="button"
            data-minus="${item.id}"
            aria-label="Remove one ${item.name}"
          >−</button>

          <span>${item.quantity}</span>

          <button
            type="button"
            data-plus="${item.id}"
            aria-label="Add one ${item.name}"
          >+</button>

        </div>

      </div>
    `).join("");

  }
}

// ==========================================
// UPDATE EVERYTHING
// ==========================================

function updateDisplay() {

  const count = getCartCount();
  const total = getCartTotal();

  saveCart();
  renderCart();
  renderMenu();

  cartCountElement.textContent = `(${count})`;
  cartTotalElement.textContent = formatPrice(total);

  floatingCount.textContent =
    `${count} ${count === 1 ? "item" : "items"}`;

  floatingTotal.textContent = formatPrice(total);

  floatingCart.hidden = count === 0;
}

// ==========================================
// CATEGORY BUTTONS
// ==========================================

categoriesElement.addEventListener("click", function (event) {

  const button = event.target.closest("[data-category]");

  if (!button) return;

  selectedCategory = button.dataset.category;

  renderCategories();
  renderMenu();

});

// ==========================================
// MENU ADD AND QUANTITY BUTTONS
// ==========================================

menuElement.addEventListener("click", function (event) {

  const addButton = event.target.closest("[data-add]");
  const plusButton = event.target.closest("[data-menu-plus]");
  const minusButton = event.target.closest("[data-menu-minus]");

  if (addButton) {
    addToCart(Number(addButton.dataset.add));
  }

  if (plusButton) {
    changeQuantity(Number(plusButton.dataset.menuPlus), 1);
  }

  if (minusButton) {
    changeQuantity(Number(minusButton.dataset.menuMinus), -1);
  }

});

// ==========================================
// CART QUANTITY BUTTONS
// ==========================================

cartItemsElement.addEventListener("click", function (event) {

  const plusButton = event.target.closest("[data-plus]");
  const minusButton = event.target.closest("[data-minus]");

  if (plusButton) {
    changeQuantity(Number(plusButton.dataset.plus), 1);
  }

  if (minusButton) {
    changeQuantity(Number(minusButton.dataset.minus), -1);
  }

});

// ==========================================
// SEARCH
// ==========================================

searchInput.addEventListener("input", renderMenu);

// ==========================================
// FLOATING CART
// ==========================================

floatingCart.addEventListener("click", function () {

  document.getElementById("cart-section").scrollIntoView({
    behavior: "smooth"
  });

});

// ==========================================
// WHATSAPP ORDER
// ==========================================

orderButton.addEventListener("click", function () {

  if (cart.length === 0) {
    alert("Please add at least one item to your cart.");
    return;
  }

  const customerName =
    document.getElementById("customer-name").value.trim();

  const tableNumber =
    document.getElementById("table-number").value.trim();

  if (!customerName || !tableNumber) {
    alert("Please enter your name and table number.");
    return;
  }

  if (
    !/^\d{10,15}$/.test(WHATSAPP_NUMBER.replace(/\D/g, "")) ||
    WHATSAPP_NUMBER.includes("X")
  ) {
    alert("Please add the cafe's WhatsApp number in script.js first.");
    return;
  }

  let message = `Hello Bean & Brew Cafe!\n\n`;

  message += `Name: ${customerName}\n`;
  message += `Table Number: ${tableNumber}\n\n`;

  message += `My Order:\n`;

  cart.forEach(item => {
    message += `${item.name} x ${item.quantity} = ₹${item.price * item.quantity}\n`;
  });

  message += `\nTotal: ₹${getCartTotal()}`;
  const note = document.getElementById("order-note").value.trim();
  if (note) message += `\nInstructions: ${note}`;

  message += `\n\nThank you!`;

  const whatsappURL =
    `https://wa.me/${WHATSAPP_NUMBER.replace(/\D/g, "")}?text=${encodeURIComponent(message)}`;

  window.open(whatsappURL, "_blank");

});

// ==========================================
// INITIALIZE WEBSITE
// ==========================================

renderCategories();
renderMenu();
updateDisplay();

// Fill table number from the QR link, e.g. ?table=5
const table = new URLSearchParams(location.search).get("table");
if (table) document.getElementById("table-number").value = table;
BUTTONS
// ==========================================

menuElement.addEventListener("click", function (event) {

  const addButton = event.target.closest("[data-add]");
  const plusButton = event.target.closest("[data-menu-plus]");
  const minusButton = event.target.closest("[data-menu-minus]");

  if (addButton) {
    addToCart(Number(addButton.dataset.add));
  }

  if (plusButton) {
    changeQuantity(Number(plusButton.dataset.menuPlus), 1);
  }

  if (minusButton) {
    changeQuantity(Number(minusButton.dataset.menuMinus), -1);
  }

});

// ==========================================
// CART QUANTITY BUTTONS
// ==========================================

cartItemsElement.addEventListener("click", function (event) {

  const plusButton = event.target.closest("[data-plus]");
  const minusButton = event.target.closest("[data-minus]");

  if (plusButton) {
    changeQuantity(Number(plusButton.dataset.plus), 1);
  }

  if (minusButton) {
    changeQuantity(Number(minusButton.dataset.minus), -1);
  }

});

// ==========================================
// SEARCH
// ==========================================

searchInput.addEventListener("input", renderMenu);

// ==========================================
// FLOATING CART
// ==========================================

floatingCart.addEventListener("click", function () {

  document.getElementById("cart-section").scrollIntoView({
    behavior: "smooth"
  });

});

// ==========================================
// WHATSAPP ORDER
// ==========================================

orderButton.addEventListener("click", function () {

  if (cart.length === 0) {
    alert("Please add at least one item to your cart.");
    return;
  }

  const customerName =
    document.getElementById("customer-name").value.trim();

  const tableNumber =
    document.getElementById("table-number").value.trim();

  if (!customerName || !tableNumber) {
    alert("Please enter your name and table number.");
    return;
  }

  if (
    !/^\d{10,15}$/.test(WHATSAPP_NUMBER.replace(/\D/g, "")) ||
    WHATSAPP_NUMBER.includes("X")
  ) {
    alert("Please add the cafe's WhatsApp number in script.js first.");
    return;
  }

  let message = `Hello Bean & Brew Cafe!\n\n`;

  message += `Name: ${customerName}\n`;
  message += `Table Number: ${tableNumber}\n\n`;

  message += `My Order:\n`;

  cart.forEach(item => {
    message += `${item.name} x ${item.quantity} = ₹${item.price * item.quantity}\n`;
  });

  message += `\nTotal: ₹${getCartTotal()}`;
  message += `\n\nThank you!`;

  const whatsappURL =
    `https://wa.me/${WHATSAPP_NUMBER.replace(/\D/g, "")}?text=${encodeURIComponent(message)}`;

  window.open(whatsappURL, "_blank");

});

// ==========================================
// INITIALIZE WEBSITE
// ==========================================

renderCategories();
renderMenu();
updateDisplay();

// Fill table number from the QR link, e.g. ?table=5
const table = new URLSearchParams(location.search).get("table");
if (table) document.getElementById("table-number").value = table;
