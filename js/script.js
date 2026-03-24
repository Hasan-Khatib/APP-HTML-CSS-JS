/* ---------------------------------------------------
   1) تعريف المنتجات (أول شيء في الملف)
--------------------------------------------------- */
let products = [
    { id: 1, name: "Marly The Rebel Eau de Parfum", price: "$35.00", img: "images/309636.webp" },
    { id: 2, name: "daroa The Rebel Eau de Parfum", price: "$25.00", img: "images/Creed-Aventus-كريد-أفنتوس.webp" },
    { id: 3, name: "senoa The Rebel Eau de Parfum", price: "$95.00", img: "images/images.jpg" },
    { id: 4, name: "paera The Rebel Eau de Parfum", price: "$45.00", img: "images/39k5Xgo1x2EmMcfkm7AOSQLgpwsFMwUmHMHSLHHY.webp" },
    { id: 5, name: "afraa The Rebel Eau de Parfum", price: "$30.00", img: "images/b2234a0d09b17eb670ad3e45b6b34f9e.jpg" },
    { id: 6, name: "temaa The Rebel Eau de Parfum", price: "$115.00", img: "images/عطر-سوفاج-تعبيرية-عن-عطور-ديور-القديمة.jpg" },
    { id: 7, name: "ihsas The Rebel Eau de Parfum", price: "$80.00", img: "images/chanel-n5-eau-de-parfum-vapo-35ml-lmching-group-limited-6_800x.jpg" },
    { id: 8, name: "badawi The Rebel Eau de Parfum", price: "$60.00", img: "images/ديور-هوم-او-دي-بارفيوم-انتنس.jpg" }
];

/* ---------------------------------------------------
   2) تخزين المنتجات مرة واحدة فقط
--------------------------------------------------- */
if (!localStorage.getItem("products")) {
    localStorage.setItem("products", JSON.stringify(products));
}

/* ---------------------------------------------------
   3) جلب المنتجات
--------------------------------------------------- */
products = JSON.parse(localStorage.getItem("products")) || [];

/* ---------------------------------------------------
   4) تسجيل الدخول
--------------------------------------------------- */
let firstname = document.querySelector("#firstname");
let account = document.querySelector("#user_info");
let user_info = document.querySelector("#user_info a");
let user = localStorage.getItem("firstname");
let circle_icon_user = document.querySelector("#circle-icon-user");
let logout = document.querySelector("#header-icon #log_out");

if (user) {
    circle_icon_user.remove();
    account.style.display = "block";
    user_info.textContent = user;
    logout.style.display = "block";
} else {
    account.style.display = "none";
    logout.style.display = "none";
}

logout.addEventListener("click", function (e) {
    e.preventDefault();
    localStorage.removeItem("firstname");
    account.style.display = "none";
    logout.style.display = "none";
    circle_icon_user.style.display = "block";
    location.reload();
});

/* ---------------------------------------------------
   5) التحقق من تسجيل الدخول
--------------------------------------------------- */
function checkLogin() {
    return localStorage.getItem("firstname") ? true : false;
}

/* ---------------------------------------------------
   6) إضافة المنتج للسلة (من LocalStorage)
--------------------------------------------------- */
function addToCart(productId) {
    if (!checkLogin()) {
        window.location.href = "register.html";
        return;
    }

    let product = products.find(p => p.id === productId);
    if (!product) return;

    let cart = JSON.parse(localStorage.getItem("cart")) || [];

    let existing = cart.find(item => item.id === productId);

    if (existing) {
        existing.qty += 1;
    } else {
        cart.push({
            id: product.id,
            name: product.name,
            price: product.price,
            img: product.img,
            qty: 1
        });
    }

    localStorage.setItem("cart", JSON.stringify(cart));

    updateCartCount();
    updateDropdownCart();
}

/* ---------------------------------------------------
   7) تحديث عداد السلة
--------------------------------------------------- */
function updateCartCount() {
    let cart = JSON.parse(localStorage.getItem("cart")) || [];
    let count = cart.reduce((total, item) => total + item.qty, 0);

    document.querySelector(".circle-count-shopping").textContent = count;
}

updateCartCount();

/* ---------------------------------------------------
   8) إضافة للمفضلة
--------------------------------------------------- */
function addToFavorites(productId) {
    let product = products.find(p => p.id === productId);
    if (!product) return;

    let favorites = JSON.parse(localStorage.getItem("favorites")) || [];

    let exists = favorites.find(item => item.id === productId);

    if (!exists) {
        favorites.push({
            id: product.id,
            name: product.name,
            price: product.price,
            img: product.img
        });
    }

    localStorage.setItem("favorites", JSON.stringify(favorites));
}

/* ---------------------------------------------------
   9) تحديث القائمة المنسدلة للسلة
--------------------------------------------------- */
function updateDropdownCart() {
    let cart = JSON.parse(localStorage.getItem("cart")) || [];
    let drop = document.querySelector(".drop-shopping div");

    drop.innerHTML = "";

    if (cart.length === 0) {
        drop.innerHTML = "<p style='padding:10px;'>No items in cart</p>";
        return;
    }

    cart.forEach(item => {
        let row = document.createElement("div");
        row.className = "drop-item";
        row.style.cssText = "display:flex;justify-content:space-between;align-items:center;padding:8px;border-bottom:1px solid #ccc;";

        row.innerHTML = `
            <span>${item.name}</span>
            <div style="display:flex;gap:8px;align-items:center;">
                <button class="minus-btn" data-id="${item.id}" style="padding:2px 6px;">-</button>
                <span>${item.qty}</span>
                <button class="plus-btn" data-id="${item.id}" style="padding:2px 6px;">+</button>
            </div>
        `;

        drop.appendChild(row);
    });

    attachDropdownButtons();
}

updateDropdownCart();

/* ---------------------------------------------------
   10) ربط أزرار + و -
--------------------------------------------------- */
function attachDropdownButtons() {
    document.querySelectorAll(".plus-btn").forEach(btn => {
        btn.addEventListener("click", () => {
            changeQty(parseInt(btn.dataset.id), +1);
        });
    });

    document.querySelectorAll(".minus-btn").forEach(btn => {
        btn.addEventListener("click", () => {
            changeQty(parseInt(btn.dataset.id), -1);
        });
    });
}

/* ---------------------------------------------------
   11) تعديل الكمية
--------------------------------------------------- */
function changeQty(productId, amount) {
    let cart = JSON.parse(localStorage.getItem("cart")) || [];
    let item = cart.find(p => p.id === productId);

    if (!item) return;

    item.qty += amount;

    if (item.qty <= 0) {
        cart = cart.filter(p => p.id !== productId);
    }

    localStorage.setItem("cart", JSON.stringify(cart));

    updateCartCount();
    updateDropdownCart();
}

/* ---------------------------------------------------
   12) عرض المنتجات في الصفحة الرئيسية
--------------------------------------------------- */
const searchInput = document.getElementById("search");
const productsContainer = document.getElementById("products-container");

function displayProducts(list) {
    productsContainer.innerHTML = "";

    if (list.length === 0) {
        productsContainer.innerHTML = `
    <p class="no-products-message">لا يوجد منتج بهذا الاسم</p>
`;
        return;
    }

    list.forEach(item => {
        productsContainer.innerHTML += `
            <div class="product">
                <img src="${item.img}">
                <div class="product-content">
                    <h4>${item.name}</h4>
                    <p class="price">Price: ${item.price}</p>

                    <button onclick="addToCart(${item.id})" class="button-cart">
                        <span class="text">Add to cart</span>
                        <span class="icon"><i class="fas fa-shopping-cart"></i></span>
                    </button>

                    <button onclick="addToFavorites(${item.id})" class="button-favorites">
                        <span class="text">Add to Favorites</span>
                        <span class="icon"><i class="fa-regular fa-heart heart"></i></span>
                    </button>
                </div>
            </div>
        `;
    });
}

displayProducts(products);

/* ---------------------------------------------------
   13) البحث 
--------------------------------------------------- */
searchInput.addEventListener("input", function () {
    let text = searchInput.value.toLowerCase();

    let filtered = products.filter(item =>
        item.name.toLowerCase().startsWith(text)
    );

    displayProducts(filtered);
});