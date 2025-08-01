let cart = [];
let totalPrice = 0;

// Function to update cart UI and total price
function updateCart() {
    const cartCount = document.getElementById('cart-count');
    const cartItems = document.getElementById('cart-items');
    const totalPriceElement = document.getElementById('total-price');

    // Update cart item count
    cartCount.innerText = cart.length;

    // Clear previous items in the cart
    cartItems.innerHTML = '';
    cart.forEach(item => {
        const li = document.createElement('li');
        li.textContent = `${item.name} - $${item.price}`;
        cartItems.appendChild(li);
    });

    // Update total price
    totalPriceElement.innerText = totalPrice.toFixed(2);
}

// Function to toggle cart modal
function toggleCart() {
    const modal = document.getElementById('cart-modal');
    modal.style.display = modal.style.display === 'flex' ? 'none' : 'flex';
}

// Function to add item to cart
function addToCart(event) {
    const productCard = event.target.closest('.product-card');
    const productId = productCard.getAttribute('data-id');
    const productName = productCard.querySelector('h2').textContent;
    const productPrice = parseFloat(productCard.querySelector('p').textContent.replace('$', ''));

    // Add item to cart array
    cart.push({ id: productId, name: productName, price: productPrice });
    totalPrice += productPrice;

    // Update cart UI
    updateCart();
}

// Function to clear cart
function clearCart() {
    cart = [];
    totalPrice = 0;
    updateCart();
    toggleCart();
}

// Function to simulate checkout
function checkout() {
    if (cart.length === 0) {
        alert("Your cart is empty!");
    } else {
        alert("Thank you for your purchase!");
        clearCart();
    }
}

// Attach event listeners to "Add to Cart" buttons
document.querySelectorAll('.add-to-cart').forEach(button => {
    button.addEventListener('click', addToCart);
});
