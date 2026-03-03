// ===== GET CART =====
let cart = JSON.parse(localStorage.getItem("cart")) || [];

// ===== ADD TO CART =====
function addToCart(name, price) {
    cart.push({ name, price });
    localStorage.setItem("cart", JSON.stringify(cart));
    updateCartCount();
    alert(name + " added to cart ☕");
}

// ===== UPDATE CART COUNT =====
function updateCartCount() {
    let count = document.getElementById("cartCount");
    if (count) {
        count.innerText = cart.length;
    }
}

updateCartCount();

function removeFromCart(index) {
    cart.splice(index, 1);
    localStorage.setItem("cart", JSON.stringify(cart));
    updateCartCount();
    showCartItems(); // 👈 re-render
}

function clearCart() {
    cart = [];
    localStorage.removeItem("cart");
    updateCartCount();
    showCartItems();
}


// ================= UI =================
function toggleMenu() {
    document.getElementById("navLinks").classList.toggle("show");
}

let darkBtn = document.getElementById("darkModeBtn");
if (darkBtn) {
    darkBtn.addEventListener("click", () => {
        document.body.classList.toggle("dark");
    });
}

// ================= CART PAGE RENDER =================
function showCartItems() {
    let cartDiv = document.getElementById("cartItems");
    let totalDiv = document.getElementById("total");

    if (!cartDiv) return;

    cartDiv.innerHTML = "";
    let total = 0;

    if (cart.length === 0) {
        cartDiv.innerHTML = "<p>Your cart is empty ☕</p>";
        totalDiv.innerText = "";
        return;
    }

    cart.forEach((item, index) => {
        cartDiv.innerHTML += `
            <div class="cart-row">
                <span>${item.name} - ₹${item.price}</span>
                <button onclick="removeFromCart(${index})">❌</button>
            </div>
        `;
        total += item.price;
    });

    totalDiv.innerText = "Total: ₹" + total;
}

updateCartCount();

function showSuccess(e) {
  e.preventDefault();
  alert("☕ Thank you! Your message has been sent successfully.");
}

function togglePassword() {
  const pass = document.getElementById("password");
  pass.type = pass.type === "password" ? "text" : "password";
}

function loginUser(e) {
  e.preventDefault();
  fetch('/login', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      email: e.target.email.value,
      password: e.target.password.value
    })
  })
  .then(res => res.ok ? window.location = '/index.html' : res.text().then(t=>alert(t)));
}
const uri = process.env.MONGO_URI;            // from backend/.env
const client = new MongoClient(uri);
await client.connect();
const db = client.db('myapp');
usersColl = db.collection('users');
