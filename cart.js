let cart = JSON.parse(localStorage.getItem("cart")) || [];

// =====================
// DISPLAY CART ITEMS
// =====================
function displayCart() {
  const container = document.getElementById("cartItems");
  const totalDisplay = document.getElementById("cartTotal");

  if (!container) return;

  if (cart.length === 0) {
    container.innerHTML = "<p>Your cart is empty.</p>";
    totalDisplay.textContent = "Total: ₹0.00";
    return;
  }

  let total = 0;
  container.innerHTML = cart.map(item => {
    const itemTotal = item.price * item.quantity;
    total += itemTotal;

    return `
      <div class="cart-item">
        <img src="${item.image}" alt="${item.name}">
        <div class="details">
          <h3>${item.name}</h3>
          <p>₹${item.price.toFixed(2)}</p>
        </div>
        <div class="actions">
          <button onclick="changeQty(${item.id}, -1)">−</button>
          <span>${item.quantity}</span>
          <button onclick="changeQty(${item.id}, 1)">+</button>
        </div>
        <div class="subtotal">
          <b>₹${itemTotal.toFixed(2)}</b>
        </div>
        <button class="delete-btn" onclick="removeItem(${item.id})">🗑️</button>
      </div>
    `;
  }).join("");

  totalDisplay.textContent = `Total: ₹${total.toFixed(2)}`;
}

// =====================
// CHANGE QUANTITY
// =====================
function changeQty(id, delta) {
  const item = cart.find(p => p.id === id);
  if (!item) return;

  item.quantity += delta;
  if (item.quantity <= 0) {
    cart = cart.filter(p => p.id !== id);
  }

  localStorage.setItem("cart", JSON.stringify(cart));
  displayCart();
}

// =====================
// DELETE ITEM
// =====================
function removeItem(id) {
  cart = cart.filter(p => p.id !== id);
  localStorage.setItem("cart", JSON.stringify(cart));
  displayCart();
}

// =====================
// BUY BUTTON
// =====================
const buyAllBtn = document.getElementById("buyAllBtn");
if (buyAllBtn) {
  buyAllBtn.addEventListener("click", () => {
    if (cart.length === 0) {
      alert("Your cart is empty!");
      return;
    }
    document.getElementById("paymentPopup").style.display = "flex";
  });
}

// =====================
// PAYMENT POPUP
// =====================
const confirmPayment = document.getElementById("confirmPayment");
const closePopup = document.getElementById("closePopup");

if (confirmPayment) {
  confirmPayment.addEventListener("click", () => {
    if (cart.length === 0) {
      alert("Your cart is empty!");
      return;
    }

    alert("✅ Payment Successful! Thank you for shopping.");

    // ✅ Save order to Order History
    let orderHistory = JSON.parse(localStorage.getItem("orderHistory")) || [];

    const newOrder = {
      id: Date.now(),
      date: new Date().toLocaleString(),
      items: cart,
      total: cart.reduce((sum, item) => sum + item.price * item.quantity, 0)
    };

    orderHistory.push(newOrder);
    localStorage.setItem("orderHistory", JSON.stringify(orderHistory));

    // ✅ Clear cart
    cart = [];
    localStorage.setItem("cart", JSON.stringify(cart));
    displayCart();

    // ✅ Close popup and redirect to order history
    document.getElementById("paymentPopup").style.display = "none";
    window.location.href = "order_history.html";
  });
}

if (closePopup) {
  closePopup.addEventListener("click", () => {
    document.getElementById("paymentPopup").style.display = "none";
  });
}

// =====================
// ON LOAD
// =====================
displayCart();

// =====================
// LOGOUT HANDLER
// =====================
const logout = document.getElementById("logout");
if (logout) {
  logout.addEventListener("click", () => {
    localStorage.removeItem("sfp_session");
    window.location.href = "login.html";
  });
}
