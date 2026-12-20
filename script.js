
// SEOUL DOGS - Website functionality

let cart = [];

const cartItems = document.getElementById("cartItems");
const cartTotal = document.getElementById("cartTotal");
const checkoutBtn = document.getElementById("checkoutBtn");

// ADD ITEMS TO CART
document.querySelectorAll(".add-btn").forEach(button => {
    button.addEventListener("click", () => {

        const name = button.dataset.name;
        const price = Number(button.dataset.price);

        const existingItem = cart.find(item => item.name === name);

        if (existingItem) {
            existingItem.quantity++;
        } else {
            cart.push({
                name: name,
                price: price,
                quantity: 1
            });
        }

        updateCart();

        button.textContent = "✓ Added!";
        setTimeout(() => {
            button.textContent = "Add to Cart";
        }, 1000);
    });
});

// UPDATE CART DISPLAY
function updateCart() {

    cartItems.innerHTML = "";

    let total = 0;

    if (cart.length === 0) {
        cartItems.innerHTML = "<li>Your cart is empty 💗</li>";
    }

    cart.forEach((item, index) => {

        const itemTotal = item.price * item.quantity;
        total += itemTotal;

        const li = document.createElement("li");

        li.innerHTML = `
            <strong>${item.name}</strong><br>
            ₹${item.price} × ${item.quantity} = ₹${itemTotal}
            <button class="remove-btn" data-index="${index}">
                Remove
            </button>
        `;

        cartItems.appendChild(li);
    });

    cartTotal.textContent = "₹" + total;

    document.querySelectorAll(".remove-btn").forEach(button => {
        button.addEventListener("click", () => {
            const index = Number(button.dataset.index);

            cart[index].quantity--;

            if (cart[index].quantity <= 0) {
                cart.splice(index, 1);
            }

            updateCart();
        });
    });
}

// CHECKOUT
checkoutBtn.addEventListener("click", () => {

    if (cart.length === 0) {
        alert("Your cart is empty! Add something delicious 💗");
        return;
    }

    let message = "SEOUL DOGS ORDER\n\n";

    cart.forEach(item => {
        message += `${item.name} x ${item.quantity} = ₹${item.price * item.quantity}\n`;
    });

    const total = cart.reduce(
        (sum, item) => sum + item.price * item.quantity,
        0
    );

    message += `\nTotal: ₹${total}`;
    message += "\n\nThis is a demo order summary.";

    alert(message);
});

// MOBILE NAVIGATION
const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

if (menuToggle && navLinks) {

    menuToggle.addEventListener("click", () => {
        navLinks.classList.toggle("active");
    });

    navLinks.querySelectorAll("a").forEach(link => {
        link.addEventListener("click", () => {
            navLinks.classList.remove("active");
        });
    });
}

// INITIAL CART
updateCart();
