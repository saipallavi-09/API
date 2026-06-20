const productContainer = document.getElementById("products");
const productTemplate = document.getElementById("product-template");
const searchInput = document.getElementById("searchInput");

const popupOverlay = document.getElementById("popupOverlay");
const closePopup = document.getElementById("closePopup");

const popupImage = document.getElementById("popupImage");
const popupTitle = document.getElementById("popupTitle");
const popupCategory = document.getElementById("popupCategory");
const popupPrice = document.getElementById("popupPrice");
const popupDescription = document.getElementById("popupDescription");
const categoryFilter = document.getElementById("categoryFilter");

let allProducts = [];

async function fetchProducts() {
    try {
        const response = await fetch("https://dummyjson.com/products?limit=30");
        const data = await response.json();

        allProducts = data.products;
        displayProducts(allProducts);

    } catch (error) {
        console.error("Error fetching products:", error);
    }
}

function displayProducts(products) {
    productContainer.innerHTML = "";

    products.forEach(product => {
        const productCard = productTemplate.content.cloneNode(true);
        const productBox = productCard.querySelector(".product");

        productCard.querySelector(".product-image").src = product.thumbnail;
        productCard.querySelector(".product-image").alt = product.title;

        productCard.querySelector(".product-title").textContent = product.title;

        productCard.querySelector(".product-category").textContent =
            "Category: " + product.category;

        productCard.querySelector(".product-price").textContent =
            "$" + product.price;

        productBox.addEventListener("click", () => {
            showPopup(product);
        });

        productContainer.appendChild(productCard);
    });
}

function showPopup(product) {
    popupImage.src = product.thumbnail;
    popupImage.alt = product.title;

    popupTitle.textContent = product.title;
    popupCategory.textContent = "Category: " + product.category;
    popupPrice.textContent = "Price: $" + product.price;
    popupDescription.textContent = product.description;

    popupOverlay.classList.add("active");
}

closePopup.addEventListener("click", () => {
    popupOverlay.classList.remove("active");
});

popupOverlay.addEventListener("click", (event) => {
    if (event.target === popupOverlay) {
        popupOverlay.classList.remove("active");
    }
});

searchInput.addEventListener("input", () => {
    const value = searchInput.value.toLowerCase();

    const filteredProducts = allProducts.filter(product =>
        product.title.toLowerCase().includes(value)
    );

    displayProducts(filteredProducts);
});

async function loadCategories() {
    const response = await fetch(
        "https://dummyjson.com/products/category-list"
    );

    const categories = await response.json();

    categories.forEach(category => {
        const option = document.createElement("option");

        option.value = category;
        option.textContent =
            category.charAt(0).toUpperCase() +
            category.slice(1);

        categoryFilter.appendChild(option);
    });
}
fetchProducts();

loadCategories();
categoryFilter.addEventListener("change", async () => {
    const selectedCategory = categoryFilter.value;

    if (selectedCategory === "all") {
        fetchProducts();
        return;
    }

    const response = await fetch(
        `https://dummyjson.com/products/category/${selectedCategory}`
    );

    const data = await response.json();

    allProducts = data.products;
    displayProducts(allProducts);
});

