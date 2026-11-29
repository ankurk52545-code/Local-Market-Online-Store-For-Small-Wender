// Product Database (Demo Data)

const products = [
    {
        id: 1,
        name: "Fresh Apples",
        category: "Grocery",
        price: 120,
        shop: "Sharma Grocery",
        image: "https://images.unsplash.com/photo-1560806887-1e4cd0b6cbd6?w=500"
    },
    {
        id: 2,
        name: "Fresh Vegetables",
        category: "Grocery",
        price: 80,
        shop: "Green Farm Store",
        image: "https://images.unsplash.com/photo-1540420773420-3366772f4999?w=500"
    },
    {
        id: 3,
        name: "Cotton T-Shirt",
        category: "Clothing",
        price: 499,
        shop: "Fashion Hub",
        image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=500"
    },
    {
        id: 4,
        name: "Headphones",
        category: "Electronics",
        price: 999,
        shop: "Tech Store",
        image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500"
    },
    {
        id: 5,
        name: "Fresh Bread",
        category: "Food",
        price: 60,
        shop: "Local Bakery",
        image: "https://images.unsplash.com/photo-1509440159596-0249088772ff?w=500"
    },
    {
        id: 6,
        name: "Rice Bag",
        category: "Grocery",
        price: 650,
        shop: "Sharma Grocery",
        image: "https://images.unsplash.com/photo-1586201375761-83865001e31c?w=500"
    }
];

let cart = [];

// Display Products
function displayProducts(items) {

    const container = document.getElementById("product-container");

    container.innerHTML = "";

    if (items.length === 0) {
        container.innerHTML = "<p>No products found.</p>";
        return;
    }

    items.forEach(product => {

        container.innerHTML += `
            <div class="product-card">
                <img src="${product.image}" alt="${product.name}">
                <div class="product-info">
                    <h3>${product.name}</h3>
                    <small>Shop: ${product.shop}</small>
                    <p>₹${product.price}</p>
                    <button onclick="addToCart(${product.id})">
                        Add to Cart
                    </button>
                </div>
            </div>
        `;
    });
}

// Add to Cart
function addToCart(id) {

    const product = products.find(item => item.id === id);

    const existing = cart.find(item => item.id === id);

    if (existing) {
        existing.quantity++;
    } else {
        cart.push({...product, quantity: 1});
    }

    updateCart();

    alert(product.name + " added to cart!");
}

// Update Cart
function updateCart() {

    document.getElementById("cart-count").innerText =
        cart.reduce((sum, item) => sum + item.quantity, 0);

    let total = 0;

    const cartItems = document.getElementById("cart-items");

    cartItems.innerHTML = "";

    cart.forEach((item, index) => {

        total += item.price * item.quantity;

        cartItems.innerHTML += `
            <div class="cart-item">
                <span>${item.name} × ${item.quantity}</span>
                <span>₹${item.price * item.quantity}</span>
                <button onclick="removeItem(${index})">❌</button>
            </div>
        `;
    });

    document.getElementById("cart-total").innerText =
        "Total: ₹" + total;
}

// Remove Cart Item
function removeItem(index) {
    cart.splice(index, 1);
    updateCart();
}

// Show Cart
function showCart() {
    document.getElementById("cart-section").style.display = "block";
    document.getElementById("cart-section").scrollIntoView({
        behavior: "smooth"
    });
}

// Close Cart
function closeCart() {
    document.getElementById("cart-section").style.display = "none";
}

// Search Products
function searchProducts() {

    const search = document.getElementById("searchInput")
        .value.toLowerCase();

    const filtered = products.filter(product =>
        product.name.toLowerCase().includes(search) ||
        product.shop.toLowerCase().includes(search)
    );

    displayProducts(filtered);
}

// Category Filter
function filterCategory(category) {

    if (category === "All") {
        displayProducts(products);
        return;
    }

    const filtered = products.filter(product =>
        product.category === category
    );

    displayProducts(filtered);
}

// Checkout Demo
function checkout() {

    if (cart.length === 0) {
        alert("Your cart is empty!");
        return;
    }

    alert("Order placed successfully!.");

    cart = [];
    updateCart();
    closeCart();
}

// Vendor Registration Demo
document.getElementById("vendorForm")
    .addEventListener("submit", function(event) {

        event.preventDefault();

        const name = document.getElementById("vendorName").value;
        const shop = document.getElementById("shopName").value;

        alert("Welcome " + name + "! Your shop " + shop +
              " has been registered successfully.");

        this.reset();
    });

// Load Products
displayProducts(products);