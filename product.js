let products = [];
let cart = JSON.parse(localStorage.getItem("cart")) || [];

fetch("products.json")
  .then(res => res.json())
  .then(data => {
    products = data;
    showProductDetails();
  })
  .catch(err => console.error("Error loading products:", err));

function showProductDetails() {
  const id = parseInt(localStorage.getItem("selectedProductId"));
  const product = products.find(p => p.id === id);
  const container = document.getElementById("productDetails");

  if (!product) {
    container.innerHTML = "<p>Product not found.</p>";
    return;
  }

  container.innerHTML = `
    <div class="details-card">
      <img src="${product.image}" alt="${product.name}">
      <div class="info">
        <h2>${product.name}</h2>
        <p><b>Type:</b> ${product.type}</p>
        <p><b>Rating:</b> ⭐ ${product.rating}</p>
        <p><b>Price:</b> ₹${product.price.toFixed(2)}</p>
        <p><b>Description:</b> ${product.description}</p>

        <h3>Cautions:</h3>
        <ul>${product.caution.map(c => `<li>${c}</li>`).join("")}</ul>

        <h3>Usage Instructions:</h3>
        <ul>${product.usage.map(u => `<li>${u}</li>`).join("")}</ul>
      </div>
    </div>

    <button class="add-btn" onclick="addToCart(${product.id})">Add to Cart 🛒</button>
  `;
}

function addToCart(id) {
  const product = products.find(p => p.id === id);
  if (!product) return;

  const existing = cart.find(item => item.id === id);
  if (existing) {
    existing.quantity++;
  } else {
    cart.push({ ...product, quantity: 1 });
  }

  localStorage.setItem("cart", JSON.stringify(cart));
  alert(`${product.name} added to your cart!`);
  window.location.href = "cart.html";
}
