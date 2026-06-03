const API = 'http://localhost:5000/api';


function updateCartCount() {
  const cart = JSON.parse(localStorage.getItem('cart')) || [];
  document.getElementById('cart-count').textContent = cart.length;
}


async function loadProducts() {
  try {
    const res = await fetch(`${API}/products`);
    const products = await res.json();
    displayProducts(products);

    
    document.getElementById('search').addEventListener('input', (e) => {
      const filtered = products.filter(p =>
        p.name.toLowerCase().includes(e.target.value.toLowerCase())
      );
      displayProducts(filtered);
    });

    
    document.getElementById('filter').addEventListener('change', (e) => {
      const filtered = e.target.value
        ? products.filter(p => p.category === e.target.value)
        : products;
      displayProducts(filtered);
    });

  } catch (err) {
    document.getElementById('products-grid').innerHTML =
      '<p class="loading">Failed to load products. Make sure server is running.</p>';
  }
}


function displayProducts(products) {
  const grid = document.getElementById('products-grid');
  if (products.length === 0) {
    grid.innerHTML = '<p class="loading">No products found.</p>';
    return;
  }
  grid.innerHTML = products.map(p => `
    <div class="product-card" onclick="window.location='product.html?id=${p._id}'">
      <img src="${p.image}" alt="${p.name}" />
      <div class="card-body">
        <div class="card-category">${p.category}</div>
        <div class="card-name">${p.name}</div>
        <div class="card-price">₹${p.price}</div>
        <button class="btn-cart" onclick="addToCart(event, '${p._id}', '${p.name}', ${p.price}, '${p.image}')">
          Add to Cart
        </button>
      </div>
    </div>
  `).join('');
}


function addToCart(event, id, name, price, image) {
  event.stopPropagation();
  const cart = JSON.parse(localStorage.getItem('cart')) || [];
  const existing = cart.find(item => item.id === id);
  if (existing) {
    existing.qty += 1;
  } else {
    cart.push({ id, name, price, image, qty: 1 });
  }
  localStorage.setItem('cart', JSON.stringify(cart));
  updateCartCount();
  alert(`${name} added to cart!`);
}

updateCartCount();
loadProducts();