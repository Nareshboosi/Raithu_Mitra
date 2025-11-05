const container = document.getElementById("orderContainer");

function loadOrders() {
  const orders = JSON.parse(localStorage.getItem("orderHistory")) || [];

  if (orders.length === 0) {
    container.innerHTML = "<p>No past orders found.</p>";
    return;
  }

  container.innerHTML = orders
    .map(
      (order, index) => `
    <div class="order">
      <h3>Order ID: ${order.id}</h3>
      <p>Date: ${order.date}</p>
      ${order.items
        .map(
          (item) => `
        <div class="order-item">
          <div style="display:flex;align-items:center;gap:10px;">
            <img src="${item.image}" alt="${item.name}" style="width:70px;height:70px;border-radius:8px;object-fit:cover;">
            <div>
              <p><b>${item.name}</b></p>
              <p>₹${item.price.toFixed(2)} × ${item.quantity}</p>
            </div>
          </div>
          <p><b>₹${(item.price * item.quantity).toFixed(2)}</b></p>
        </div>
      `
        )
        .join("")}
      <div class="order-footer">
        <div class="order-total">Total: ₹${order.total.toFixed(2)}</div>
        <button class="remove-btn" onclick="removeOrder(${index})">Remove Order ❌</button>
      </div>
    </div>
  `
    )
    .join("");
}

function removeOrder(index) {
  const orders = JSON.parse(localStorage.getItem("orderHistory")) || [];
  orders.splice(index, 1); // remove selected order
  localStorage.setItem("orderHistory", JSON.stringify(orders));
  loadOrders(); // refresh the list
}

loadOrders();
