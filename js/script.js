
let cart = [];

const cartItems = document.getElementById("cart-items");
const cartTotal = document.getElementById("cart-total");

function updateCart() {
    cartItems.innerHTML = "";

    if (cart.length === 0) {
        cartItems.innerHTML = '<p class="empty">Your cart is empty.</p>';
    }

    let total = 0;

    cart.forEach((item, index) => {
        total += item.price * item.quantity;

        const div = document.createElement("div");
        div.className = "cart-item";

        const name = document.createElement("span");
        name.textContent = `${item.name} x ${item.quantity}`;

        const price = document.createElement("span");
        price.textContent = `${item.price * item.quantity} EGP`;

        const removeButton = document.createElement("button");
        removeButton.textContent = "Remove";

        removeButton.addEventListener("click", () => {
            cart.splice(index, 1);
            updateCart();
        });

        div.append(name, price, removeButton);
        cartItems.appendChild(div);
    });

    cartTotal.textContent = total;
}

document.querySelectorAll(".add-to-cart").forEach(button => {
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
        alert(name + " added to cart!");
    });
});

document.getElementById("clear-cart").addEventListener("click", () => {
    cart = [];
    updateCart();
});

document.getElementById("checkout").addEventListener("click", () => {
    if (cart.length === 0) {
        alert("Your cart is empty!");
        return;
    }

    alert("Your order is ready! WhatsApp ordering will be connected soon.");
});

updateCart();
