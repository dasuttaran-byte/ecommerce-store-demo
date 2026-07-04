//Cart Counter logic
let cartCount = 0;
function addToCart() {
    cartCount++;
    document.getElementById('cart-count').textContent = cartCount;
    alert('Item added to cart successfully!');
}


// Form Validation logic
function validateForm() {
    const name = document.getElementById('name').value.trim();
    const email = document.getElementById('email').value.trim();
    const address = document.getElementById('address').value.trim();
    const payment = document.getElementById('payment').value.trim();

    if (name === '' || email === '' || address === '' || payment === '') {
        alert('Please fill in all the fields before submitting.');
        return false;
    }

    // Simple email format validation
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if(!email.match(emailPattern)) {
        alert('Please enter a valid email address.');
        return false;
    }

    alert('Order placed successfully! Thank you for shopping with SmartShop.');
    return true;
 
}