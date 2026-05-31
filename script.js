// Sample products data
const productsData = {
    chains: [
        { id: 1, name: 'Silver Chain', category: 'Chains', price: 299, image: '⛓️', description: 'Beautiful handmade silver chain' },
        { id: 2, name: 'Gold Chain', category: 'Chains', price: 399, image: '⛓️', description: 'Elegant gold plated chain' },
        { id: 3, name: 'Beaded Chain', category: 'Chains', price: 349, image: '⛓️', description: 'Unique beaded decorative chain' }
    ],
    keychains: [
        { id: 4, name: 'Leather Keychain', category: 'Keychains', price: 149, image: '🔑', description: 'Premium leather keychain' },
        { id: 5, name: 'Crystal Keychain', category: 'Keychains', price: 199, image: '🔑', description: 'Sparkling crystal keychain' }
    ],
    soaps: [
        { id: 6, name: 'Lavender Soap', category: 'Soaps', price: 99, image: '🧼', description: 'Natural lavender soap' },
        { id: 7, name: 'Rose Soap', category: 'Soaps', price: 99, image: '🧼', description: 'Fragrant rose soap' }
    ]
};

let allProducts = [];

// Combine all products
Object.values(productsData).forEach(category => {
    allProducts.push(...category);
});

// Load featured products
function loadFeaturedProducts() {
    const featured = document.getElementById('featured-products');
    if (featured) {
        allProducts.slice(0, 6).forEach(product => {
            featured.innerHTML += createProductCard(product);
        });
    }
}

// Create product card HTML
function createProductCard(product) {
    return `
        <div class="product-card" onclick="openProductModal(${product.id})">
            <div class="product-image">${product.image}</div>
            <div class="product-info">
                <div class="product-category">${product.category}</div>
                <div class="product-name">${product.name}</div>
                <div class="product-price">₹${product.price}</div>
                <button class="add-to-cart" onclick="event.stopPropagation(); addToCart(${product.id})">Add to Cart</button>
            </div>
        </div>
    `;
}

// Cart functionality
let cart = [];

function addToCart(productId) {
    const product = allProducts.find(p => p.id === productId);
    if (product) {
        cart.push(product);
        updateCartCount();
        showNotification('Added to cart!');
    }
}

function updateCartCount() {
    const cartCounts = document.querySelectorAll('.cart-count');
    cartCounts.forEach(count => {
        count.textContent = cart.length;
    });
}

function showNotification(message) {
    alert(message);
}

// Product Modal
function openProductModal(productId) {
    const product = allProducts.find(p => p.id === productId);
    if (product) {
        document.getElementById('modalImg').textContent = product.image;
        document.getElementById('modalTitle').textContent = product.name;
        document.getElementById('modalDescription').textContent = product.description;
        document.getElementById('modalPrice').textContent = `₹${product.price}`;
        document.getElementById('addToCartBtn').onclick = () => {
            addToCart(productId);
            closeModal();
        };
        document.getElementById('productModal').style.display = 'block';
    }
}

function closeModal() {
    document.getElementById('productModal').style.display = 'none';
}

window.onclick = function(event) {
    const modal = document.getElementById('productModal');
    if (event.target === modal) {
        modal.style.display = 'none';
    }
}

const closeBtn = document.querySelector('.close');
if (closeBtn) {
    closeBtn.onclick = closeModal;
}

// Initialize
loadFeaturedProducts();
updateCartCount();