// Bean & Brew Cafe
// Digital menu, cart and WhatsApp ordering

const WHATSAPP_NUMBER = "91XXXXXXXXXX";
// Replace XXXXXXXXXX with the cafe's WhatsApp number.
// Example format: 919876543210

const foods = [
  {
    id: 1,
    name: "Classic Burger",
    category: "Burgers",
    price: 149,
    description: "Fresh vegetables and a delicious classic patty.",
    emoji: "🍔",
    image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=600"
  },
  {
    id: 2,
    name: "Cheese Burger",
    category: "Burgers",
    price: 179,
    description: "A juicy burger layered with melted cheese.",
    emoji: "🍔",
    image: "https://images.unsplash.com/photo-1553979459-d2229ba7433a?w=600"
  },
  {
    id: 3,
    name: "Margherita Pizza",
    category: "Pizza",
    price: 249,
    description: "Classic pizza with cheese and fresh herbs.",
    emoji: "🍕",
    image: "https://images.unsplash.com/photo-1579751626657-72bc17010498?w=600"
  },
  {
    id: 4,
    name: "Farmhouse Pizza",
    category: "Pizza",
    price: 299,
    description: "Loaded with fresh vegetables and cheese.",
    emoji: "🍕",
    image: "https://images.unsplash.com/photo-1571407970349-bc81e7e96d47?w=600"
  },
  {
    id: 5,
    name: "Cold Coffee",
    category: "Drinks",
    price: 99,
    description: "Chilled, creamy coffee for a refreshing break.",
    emoji: "☕",
    image: "https://images.unsplash.com/photo-1461023058943-07fcbe16d735?w=600"
  },
  {
    id: 6,
    name: "Fresh Lemonade",
    category: "Drinks",
    price: 79,
    description: "Fresh lemon drink served chilled.",
    emoji: "🍋",
    image: "https://images.unsplash.com/photo-1507281549113-040fcfef650e?w=600"
  },
  {
    id: 7,
    name: "French Fries",
    category: "Snacks",
    price: 119,
    description: "Golden, crispy and lightly seasoned fries.",
    emoji: "🍟",
    image: "https://images.unsplash.com/photo-1573080496219-bb080dd4f877?w=600"
  },
  {
    id: 8,
    name: "Chocolate Cake",
    category: "Desserts",
    price: 129,
    description: "Rich chocolate cake for a sweet finish.",
    emoji: "🍰",
    image: "https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=600"
  }
];

let selectedCategory = "All";
let cart = [];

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

function formatPrice(amount) {
  return "₹" + amount;
}

// Create category buttons
function renderCategories() {
  const categories = [
    "All",
    ...new Set(foods.map(food => food.category))
  ];

  categoriesElement.innerHTML = categories.map(category => `
    <button
      class="category-btn ${category === selectedCategory ? "active" : ""}"
      data-category="${category}"
      type="button"
    >
      ${category}
    </button>
  `).join("");
}

// Display food cards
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
      <p class="no-results">No matching items found. Try another search.</p>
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
        <p class="menu-description">${food.description}</p>

        <div class="menu-bottom">
          <span class="menu-price">${formatPrice(food.price)}</span>
          <button
            class="add-btn"
            type="button"
            data-add="${food.id}"
          >
            + Add
          </button>
        </div>
      </div>
    </article>
  `).join("");

  // Show a neat fallback if an external photo fails to load.
  menuElement.querySelectorAll(".menu-image img").forEach(img => {
    img.addEventListener("error", function () {
      const food = filteredFoods.find(item => item.name === img.alt);

      const fallback = document.createElement("div");
      fallback.className = "image-fallback";
      fallback.innerHTML = `
        <span>${food ? food.emoji : "🍽️"}</span>
        <small>${food ? food.name : "Bean & Brew"}</small>
      `;

      img.replaceWith(fallback);
    }, { once: true });
  });
}

// Add item to cart
function addToCart(id) {
  const food = foods.find(item => item.id === id);

  if (!food) return;

  const existingItem = cart.find(item => item.id === id);

  if (existingItem) {
    existingItem.quantity += 1;
  } else {
    cart.push({
      ...food,
      quantity: 1
    });
  }

  updateDisplay();
}

// Change item quantity
function changeQuantity(id, change) {
  const item = cart.find(product => product.id === id);

  if (!item) return;

  item.quantity += change;

  if (item.quantity <= 0) {
    cart = cart.filter(product => product.id !== id);
  }

  updateDisplay();
}

// Calculate cart totals
function getCartCount() {
  return cart.reduce((total, item) => total + item.quantity, 0);
}

function getCartTotal() {
  return cart.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  );
}

// Render cart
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

// Update every cart display
function updateDisplay() {
  const count = getCartCount();
  const total = getCartTotal();

  renderCart();

  cartCountElement.textContent = `(${count})`;
  cartTotalElement.textContent = formatPrice(total);

  floatingCount.textContent =
    `${count} ${count === 1 ? "item" : "items"}`;

  floatingTotal.textContent = formatPrice(total);

  floatingCart.hidden = count === 0;
}

// Handle category selection
categoriesElement.addEventListener("click", function (event) {
  const button = event.target.closest("[data-category]");

  if (!button) return;

  selectedCategory = button.dataset.category;

  renderCategories();
  renderMenu();
});

// Handle Add buttons
menuElement.addEventListener("click", function (event) {
  const button = event.target.closest("[data-add]");

  if (!button) return;

  addToCart(Number(button.dataset.add));
});

// Handle quantity buttons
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

// Search menu
searchInput.addEventListener("input", renderMenu);

// Floating cart scroll
floatingCart.addEventListener("click", function () {
  document.getElementById("cart-section").scrollIntoView({
    behavior: "smooth"
  });
});

// WhatsApp order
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

  if (!/^\d{10,15}$/.test(WHATSAPP_NUMBER.replace(/\D/g, "")) ||
      WHATSAPP_NUMBER.includes("X")) {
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

// Initial setup
renderCategories();
renderMenu();
updateDisplay();
