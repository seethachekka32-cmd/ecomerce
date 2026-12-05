const products = [
    { id: 1, name: "Wireless Headphones", category: "Electronics", price: 1499, image: "https://placehold.co/400x300/eaf0f8/263653?text=Headphones" },
    { id: 2, name: "Smart Watch", category: "Electronics", price: 2499, image: "https://placehold.co/400x300/eaf0f8/263653?text=Smart+Watch" },
    { id: 3, name: "Everyday Sneakers", category: "Fashion", price: 1999, image: "https://placehold.co/400x300/eaf0f8/263653?text=Sneakers" },
    { id: 4, name: "Travel Backpack", category: "Fashion", price: 999, image: "https://placehold.co/400x300/eaf0f8/263653?text=Backpack" },
    { id: 5, name: "Coffee Maker", category: "Home", price: 3299, image: "https://placehold.co/400x300/eaf0f8/263653?text=Coffee+Maker" },
    { id: 6, name: "Desk Lamp", category: "Home", price: 799, image: "https://placehold.co/400x300/eaf0f8/263653?text=Desk+Lamp" }
];

let cartCount = 0;
let activeCategory = "All";

function renderProducts() {
    const query = document.getElementById("search").value.trim().toLowerCase();
    const filtered = products.filter(product => {
        const matchesText = product.name.toLowerCase().includes(query) ||
            product.category.toLowerCase().includes(query);
        const matchesCategory = activeCategory === "All" || product.category === activeCategory;
        return matchesText && matchesCategory;
    });

    const list = document.getElementById("productList");
    document.getElementById("resultCount").textContent = `${filtered.length} products`;

    if (filtered.length === 0) {
        list.innerHTML = '<p class="empty">No products found. Try another search.</p>';
        return;
    }

    list.innerHTML = filtered.map(product => `
        <article class="product">
            <img src="${product.image}" alt="${product.name}">
            <h3>${product.name}</h3>
            <p class="category">${product.category}</p>
            <p class="price">₹${product.price.toLocaleString("en-IN")}</p>
            <button class="add-button" type="button" data-product-id="${product.id}">
                Add to Cart
            </button>
        </article>
    `).join("");
}

document.getElementById("searchButton").addEventListener("click", renderProducts);
document.getElementById("search").addEventListener("input", renderProducts);

document.getElementById("productList").addEventListener("click", event => {
    const button = event.target.closest("[data-product-id]");
    if (!button) return;
    cartCount += 1;
    document.getElementById("cartCount").textContent = cartCount;
    button.textContent = "Added!";
    setTimeout(() => { button.textContent = "Add to Cart"; }, 800);
});

document.querySelectorAll(".nav a[data-category]").forEach(link => {
    link.addEventListener("click", () => {
        activeCategory = link.dataset.category;
        renderProducts();
    });
});

document.querySelector('.nav a[href="#products"]').addEventListener("click", () => {
    activeCategory = "All";
    renderProducts();
});

renderProducts();
