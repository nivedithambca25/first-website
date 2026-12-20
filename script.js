

// SEOUL DOGS SHOPPING CART

let cart = [];

const cartItems = document.getElementById("cartItems");
const cartTotal = document.getElementById("cartTotal");
const checkoutBtn = document.getElementById("checkoutBtn");

// ADD TO CART
document.querySelectorAll(".add-btn").forEach(button => {
    button.addEventListener("click", function () {

        const name = this.dataset.name;
        const price = Number(this.dataset.price);

        const existing = cart.find(item => item.name === name);

        if (existing) {
            existing.quantity++;
        } else {
            cart.push({
                name: name,
                price: price,
                quantity: 1
            });
        }

        updateCart();

        this.textContent = "✓ Added!";
        setTimeout(() => {
            this.textContent = "Add to Cart +";
        }, 1000);
    });
});

// UPDATE CART
function updateCart() {
    cartItems.innerHTML = "";

    let total = 0;

    if (cart.length === 0) {
        cartItems.innerHTML = "<li>Your cart is empty 💗</li>";
    }

    cart.forEach((item, index) => {
        total += item.price * item.quantity;

        const li = document.createElement("li");

        const details = document.createElement("span");
        details.textContent =
            `${item.name} × ${item.quantity} — ₹${item.price * item.quantity}`;

        const remove = document.createElement("button");
        remove.textContent = "− Remove";
        remove.className = "remove-btn";

        remove.addEventListener("click", () => {
            item.quantity--;

            if (item.quantity <= 0) {
                cart.splice(index, 1);
            }

            updateCart();
        });

        li.appendChild(details);
        li.appendChild(remove);
        cartItems.appendChild(li);
    });

    cartTotal.textContent = "₹" + total;
}

// CHECKOUT SUMMARY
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
        (sum, item) => sum + item.price * item.quantity, 0
    );

    message += `\nTotal: ₹${total}`;
    message += "\n\nThis is a demo order summary.";

    alert(message);
});

// MOBILE MENU
const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

menuToggle.addEventListener("click", () => {
    navLinks.classList.toggle("active");
});

navLinks.querySelectorAll("a").forEach(link => {
    link.addEventListener("click", () => {
        navLinks.classList.remove("active");
    });
});

// FIRST CART DISPLAY
updateCart();
