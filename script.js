let cart = [];

const addToCartButtons = document.querySelectorAll(".add-to-cart");
const cartCount = document.getElementById("cart-count");
const cartBtn = document.getElementById("cart-btn");
const cartModal = document.getElementById("cart-modal");
const closeCart = document.getElementById("close-cart");
const cartItemsList = document.getElementById("cart-items");
const totalPrice = document.getElementById("total-price");
const clearCartBtn = document.getElementById("clear-cart");
const checkoutBtn = document.getElementById("checkout");

// Add items to cart
addToCartButtons.forEach((btn) => {
  btn.addEventListener("click", (e) => {
    const product = e.target.closest(".product");
    const name = product.getAttribute("data-name");
    const price = parseInt(product.getAttribute("data-price"));

    const existing = cart.find((item) => item.name === name);
    if (existing) {
      existing.quantity++;
    } else {
      cart.push({ name, price, quantity: 1 });
    }
    updateCart();
  });
});

// Update cart display
function updateCart() {
  cartCount.textContent = cart.reduce((sum, item) => sum + item.quantity, 0);

  cartItemsList.innerHTML = "";
  let total = 0;

  cart.forEach((item, index) => {
    const li = document.createElement("li");
    li.classList.add("cart-item");
    li.innerHTML = `
      ${item.name} x${item.quantity} - ₹${item.price * item.quantity}
      <div>
        <button onclick="increaseQty(${index})">+</button>
        <button onclick="decreaseQty(${index})">−</button>
        <button onclick="removeItem(${index})">🗑️</button>
      </div>
    `;
    cartItemsList.appendChild(li);
    total += item.price * item.quantity;
  });

  totalPrice.textContent = total;
}

// Increase quantity
function increaseQty(index) {
  cart[index].quantity++;
  updateCart();
}

// Decrease quantity
function decreaseQty(index) {
  if (cart[index].quantity > 1) {
    cart[index].quantity--;
  } else {
    cart.splice(index, 1);
  }
  updateCart();
}

// Remove item
function removeItem(index) {
  cart.splice(index, 1);
  updateCart();
}

// Clear all items
clearCartBtn.addEventListener("click", () => {
  cart = [];
  updateCart();
});

// Show / Hide Cart
cartBtn.addEventListener("click", () => {
  cartModal.classList.remove("hidden");
});

closeCart.addEventListener("click", () => {
  cartModal.classList.add("hidden");
});

// Checkout Simulation
checkoutBtn.addEventListener("click", () => {
  if (cart.length === 0) {
    alert("Your cart is empty!");
  } else {
    alert("✅ Order placed successfully!");
    cart = [];
    updateCart();
    cartModal.classList.add("hidden");
  }
});
