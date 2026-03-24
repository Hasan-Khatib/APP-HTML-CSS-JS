let container = document.getElementById("cart-items");

function loadCartPage() {
    let cart = JSON.parse(localStorage.getItem("cart")) || [];

    container.innerHTML = "";

    if (cart.length === 0) {
        container.innerHTML = "<h2>No items in cart</h2>";
        return;
    }

    cart.forEach(item => {
        let card = document.createElement("div");
        card.className = "cart-card";

        card.innerHTML = `
            <img src="${item.img}">
            <div class="cart-content">
                <h4>${item.name}</h4>
                <p class="price">${item.price}</p>

                <div class="qty-box">
                    <button onclick="changeQty(${item.id}, -1)">-</button>
                    <span>${item.qty}</span>
                    <button onclick="changeQty(${item.id}, +1)">+</button>
                </div>

                <button class="remove-btn" onclick="removeItem(${item.id})">Remove</button>
            </div>
        `;

        container.appendChild(card);
    });
}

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
    loadCartPage();
}

function removeItem(id) {
    let cart = JSON.parse(localStorage.getItem("cart")) || [];
    cart = cart.filter(p => p.id !== id);
    localStorage.setItem("cart", JSON.stringify(cart));
    updateCartCount();
    loadCartPage();
}

loadCartPage();