// Shop page functionality

const productsData = {
    chains: [
        { id: 1, name: 'Silver Chain', category: 'Chains', price: 299, image: '⛓️', description: 'Beautiful handmade silver chain' },
        { id: 2, name: 'Gold Chain', category: 'Chains', price: 399, image: '⛓️', description: 'Elegant gold plated chain' },
        { id: 3, name: 'Beaded Chain', category: 'Chains', price: 349, image: '⛓️', description: 'Unique beaded decorative chain' }
    ],
    keychains: [
        { id: 4, name: 'Leather Keychain', category: 'Keychains', price: 149, image: '🔑', description: 'Premium leather keychain' },
        { id: 5, name: 'Crystal Keychain', category: 'Keychains', price: 199, image: '🔑', description: 'Sparkling crystal keychain' },
        { id: 6, name: 'Wooden Keychain', category: 'Keychains', price: 129, image: '🔑', description: 'Eco-friendly wooden keychain' }
    ],
    soaps: [
        { id: 7, name: 'Lavender Soap', category: 'Soaps', price: 99, image: '🧼', description: 'Natural lavender soap' },
        { id: 8, name: 'Rose Soap', category: 'Soaps', price: 99, image: '🧼', description: 'Fragrant rose soap' },
        { id: 9, name: 'Charcoal Soap', category: 'Soaps', price: 129, image: '🧼', description: 'Detoxifying charcoal soap' }
    ]
};

let allProducts = [];
let selectedCategory = 'all';
let maxPrice = 10000;

// Combine all products
Object.values(productsData).forEach(category => {
    allProducts.push(...category);
});

// Load categories
function loadCategories() {
    const categoryList = document.getElementById('category-list');
    if (categoryList) {
        categoryList.innerHTML = '<div class="category-item active" onclick="filterByCategory(\'all\')" data-category="all">All Products</div>';
        Object.keys(productsData).forEach(category => {
            const categoryName = category.charAt(0).toUpperCase() + category.slice(1);
            categoryList.innerHTML += `<div class="category-item" onclick="filterByCategory(\'${category}\')" data-category="${category}">${categoryName}</div>`;
        });
    }
}

// Filter by category
function filterByCategory(category) {
    selectedCategory = category;
    updateCategoryUI();
    displayProducts();
}

function updateCategoryUI() {
    document.querySelectorAll('.category-item').forEach(item => {
        item.classList.remove('active');
        if (item.dataset.category === selectedCategory) {
            item.classList.add('active');
        }
    });
}

// Display products
function displayProducts() {
    const container = document.getElementById('products-container');
    if (container) {
        container.innerHTML = '';
        
        let filtered = allProducts;
        
        if (selectedCategory !== 'all') {
            filtered = filtered.filter(p => p.category.toLowerCase() === selectedCategory.toLowerCase());
        }
        
        filtered = filtered.filter(p => p.price <= maxPrice);
        
        if (filtered.length === 0) {
            container.innerHTML = '<p style="grid-column: 1/-1; text-align: center; color: #999;">No products found</p>';
        } else {
            filtered.forEach(product => {
                container.innerHTML += createProductCard(product);
            });
        }
    }
}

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

// Price filter
const priceSlider = document.getElementById('price-slider');
if (priceSlider) {
    priceSlider.addEventListener('input', (e) => {
        maxPrice = e.target.value;
        document.getElementById('price-value').textContent = maxPrice;
        displayProducts();
    });
}

// Cart functionality
let cart = [];

function addToCart(productId) {
    const product = allProducts.find(p => p.id === productId);
    if (product) {
        cart.push(product);
        updateCartCount();
        alert('Added to cart!');
    }
}

function updateCartCount() {
    const cartCounts = document.querySelectorAll('.cart-count');
    cartCounts.forEach(count => {
        count.textContent = cart.length;
    });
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
loadCategories();
displayProducts();
updateCartCount();