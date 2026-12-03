const API_URL = "https://dummyjson.com/products?limit=20";
const FALLBACK_DATA = {
    products: [
        {
            id: 1,
            title: "Example Product",
            description: "Product description",
            category: "beauty",
            price: 9.99,
            rating: 4.5,
            stock: 50,
            thumbnail: "https://example.com/product.png"
        }
    ],
    total: 100,
    skip: 0,
    limit: 20
};

const productList = document.getElementById("productList");
const searchInput = document.getElementById("searchInput");
const message = document.getElementById("message");
const refreshBtn = document.getElementById("refreshBtn");
const sortSelect = document.getElementById("sortSelect");
const detailView = document.getElementById("detailView");
const productDetail = document.getElementById("productDetail");
const backBtn = document.getElementById("backBtn");

let products = [];
async function fetchProducts() {

    message.textContent = "Ürünler yükleniyor...";
    refreshBtn.disabled = true;

    try {

        const response = await fetch(API_URL);

        if (!response.ok) {
            throw new Error("API bağlantı hatası");
        }

        const data = await response.json();

        products = data.products;

        renderProducts(products);

        message.textContent =
            `${products.length} ürün yüklendi.`;

    } catch (error) {

        console.error(error);

        products = FALLBACK_DATA.products;
        renderProducts(products);

        message.textContent =
            "Ürünler yüklenemedi. Örnek ürün gösteriliyor.";

    } finally {

        refreshBtn.disabled = false;

    }

}

refreshBtn.addEventListener("click", fetchProducts);
fetchProducts();

function renderProducts(productArray) {

    productList.replaceChildren();

    if (productArray.length === 0) {

        message.textContent = "Ürün bulunamadı.";

        return;

    }

    productArray.forEach(function (product) {

        const card = document.createElement("article");

        card.className = "product-card";

        const image = document.createElement("img");

        image.src = product.thumbnail;
        image.alt = product.title;

        const title = document.createElement("h3");

        title.textContent = product.title;

        const category = document.createElement("span");

        category.className = "category";
        category.textContent = product.category;

        const price = document.createElement("p");

        price.className = "price";
        price.textContent = `$${product.price.toFixed(2)}`;

        const button = document.createElement("button");

        button.textContent = "İncele";

        button.addEventListener("click", function () {

            showProductDetail(product.id);

        });

        card.append(image, title, category, price, button);

        productList.appendChild(card);

    });

}
const connectionStatus =
    document.getElementById("connectionStatus");

function updateConnectionStatus() {

    if (navigator.onLine) {

        connectionStatus.textContent =
            "● Çevrim içi";

        connectionStatus.className =
            "status online";

    } else {

        connectionStatus.textContent =
            "● Çevrim dışı - Kayıtlı veriler görüntüleniyor.";

        connectionStatus.className =
            "status offline";

    }

}

window.addEventListener(
    "online",
    updateConnectionStatus
);

window.addEventListener(
    "offline",
    updateConnectionStatus
);

updateConnectionStatus();
const installBtn =
    document.getElementById("installBtn");

let deferredPrompt = null;

window.addEventListener(
    "beforeinstallprompt",
    function (event) {

        event.preventDefault();

        deferredPrompt = event;

        installBtn.hidden = false;

    }
);

installBtn.addEventListener("click", async function () {

    if (!deferredPrompt) {
        return;
    }

    await deferredPrompt.prompt();

    const result = await deferredPrompt.userChoice;

    if (result.outcome === "accepted") {

        console.log("Kullanıcı yüklemeyi kabul etti.");

    } else {

        console.log("Kullanıcı yüklemeyi reddetti.");

    }

    deferredPrompt = null;

    installBtn.hidden = true;

});

window.addEventListener("appinstalled", function () {

    installBtn.hidden = true;

    deferredPrompt = null;

    console.log("SmartShop uygulaması yüklendi.");

});
sortSelect.addEventListener("change", function () {

    let sortedProducts = [...products];

    if (this.value === "asc") {
        sortedProducts.sort((a, b) => a.price - b.price);
    }

    else if (this.value === "desc") {
        sortedProducts.sort((a, b) => b.price - a.price);
    }

    renderProducts(sortedProducts);

});