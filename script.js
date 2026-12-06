
let cart = [];

const cartItems = document.getElementById("cart-items");
const cartTotal = document.getElementById("cart-total");

// Add products to cart
document.querySelectorAll(".add-to-cart").forEach(button => {
    button.addEventListener("click", function () {
        const name = this.dataset.name;
        const price = Number(this.dataset.price);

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
    });
});

// Update cart display
function updateCart() {
    cartItems.innerHTML = "";

    if (cart.length === 0) {
        cartItems.innerHTML = "<p>Your cart is empty.</p>";
    }

    let total = 0;

    cart.forEach((item, index) => {
        const subtotal = item.price * item.quantity;
        total += subtotal;

        const div = document.createElement("div");

        const details = document.createElement("p");
        details.textContent =
            `${item.name} - ${item.price} EGP × ${item.quantity} = ${subtotal} EGP`;

        const removeButton = document.createElement("button");
        removeButton.textContent = "Remove";
        removeButton.addEventListener("click", () => {
            cart.splice(index, 1);
            updateCart();
        });

        div.appendChild(details);
        div.appendChild(removeButton);
        cartItems.appendChild(div);
    });

    cartTotal.textContent = total;
}

// Clear cart
document.getElementById("clear-cart").addEventListener("click", () => {
    cart = [];
    updateCart();
});

// Place order
document.getElementById("checkout").addEventListener("click", () => {
    if (cart.length === 0) {
        alert("Your cart is empty!");
        return;
    }

    alert("Your order has been prepared! WhatsApp ordering will be connected soon.");
});
