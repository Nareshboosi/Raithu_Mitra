// =====================
// GLOBAL VARIABLES
// =====================
let products = [];
let cart = JSON.parse(localStorage.getItem("cart")) || [];

// =====================
// FETCH PRODUCTS
// =====================
fetch("products.json")
  .then(res => res.json())
  .then(data => {
    products = data;
    displayProducts(products);
  })
  .catch(err => console.error("Error loading products:", err));

// =====================
// DISPLAY PRODUCTS
// =====================
function displayProducts(items) {
  const grid = document.getElementById("productGrid");
  if (!grid) return;

  grid.innerHTML = items.map(p => `
    <div class="card">
      <img src="${p.image}" alt="${p.name}">
      <h3>${p.name}</h3>
      <p>⭐ ${p.rating}</p>
      <p>${p.description}</p>
      <b><p>₹${p.price.toFixed(2)}</p></b>
      <button class="view-btn" onclick="viewProduct(${p.id})">View Details</button>
    </div>
  `).join("");
}

// Redirect to product details page
function viewProduct(id) {
  localStorage.setItem("selectedProductId", id);
  window.location.href = "product.html";
}


// =====================
// ADD TO CART
// =====================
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
  alert(`${product.name} added to cart!`);
}

// =====================
// SEARCH FUNCTIONALITY
// =====================
const searchInput = document.getElementById("searchInput");
if (searchInput) {
  searchInput.addEventListener("input", e => {
    const val = e.target.value.toLowerCase();
    const filtered = products.filter(p => p.name.toLowerCase().includes(val));
    displayProducts(filtered);
  });
}

// =====================
// CATEGORY FILTER
// =====================
document.querySelectorAll(".filter").forEach(btn => {
  btn.addEventListener("click", () => {
    document.querySelectorAll(".filter").forEach(b => b.classList.remove("active"));
    btn.classList.add("active");

    const cat = btn.dataset.category;
    const filtered = cat === "all" ? products : products.filter(p => p.type === cat);
    displayProducts(filtered);
  });
});
