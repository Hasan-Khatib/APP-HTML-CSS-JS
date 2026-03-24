let favorites = JSON.parse(localStorage.getItem("favorites")) || [];

let container = document.getElementById("fav-items");

function displayFavorites() {
    container.innerHTML = "";

    favorites.forEach(item => {
        container.innerHTML += `
            <div class="cart-card">
                <img src="${item.img}" alt="">
                
                <div class="cart-content">
                    <h4>${item.name}</h4>
                    <p class="price">${item.price}</p>

                    <button class="remove-btn" onclick="removeFavorite(${item.id})">Remove</button>
                </div>
            </div>
        `;
    });
}

function removeFavorite(id) {
    favorites = favorites.filter(item => item.id != id);
    localStorage.setItem("favorites", JSON.stringify(favorites));
    displayFavorites();
}

displayFavorites();