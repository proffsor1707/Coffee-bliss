let cart = JSON.parse(localStorage.getItem("cart")) || [];
let cartItemsDiv = document.getElementById("cartItems");
let total = 0;

cartItemsDiv.innerHTML = "";

cart.forEach((item, index) => {
    total += item.price;

    cartItemsDiv.innerHTML += `
        <div class="cart-item">
            ${item.name} - ₹${item.price}
            <button onclick="removeItem(${index})">❌</button>
        </div>
    `;
});

document.getElementById("totalPrice").innerText = "Total: ₹" + total;

function removeItem(index) {
    cart.splice(index, 1);
    localStorage.setItem("cart", JSON.stringify(cart));
    location.reload();
}

function clearCart() {
    localStorage.removeItem("cart");
    location.reload();
}