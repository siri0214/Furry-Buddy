const themeButton = 
document.getElementById("theme-toggle");
themeButton.addEventListener("click", function(){

    document.body.classList.toggle("dark-mode");

    if (document.body.classList.contains("dark-mode")) {
        themeButton.textContent = "Light Mode";
    } 
    else {
        themeButton.textContent = "Dark Mode";
    }

});
const products = [
    { name: "Pet Food", price: "₹499" },
    { name: "Pet Toys", price: "₹199" },
    { name: "Pet Bed", price: "₹799" },
    { name: "Pet Shampoo", price: "₹299" },
    { name: "Food Bowl", price: "₹149" },
    { name: "Pet Collar", price: "₹249" }
];

const productList = document.getElementById("product-list");

products.forEach(function(product) {
    productList.innerHTML += `
        <div class="product-card">
            <h3>${product.name}</h3>
            <p>${product.price}</p>
            <button>Add to Cart</button>
        </div>
    `;
});
let cartCount = 0;

const cartDisplay = document.getElementById("cart-count");

const cartButtons = document.querySelectorAll(".product-card button");

cartButtons.forEach(function(button) {
    button.addEventListener("click", function() {
        cartCount++;
        cartDisplay.textContent = "Cart(" + cartCount + ")";
    });
});
const contactForm = document.getElementById("contact-form");

contactForm.addEventListener("submit", function(event) {

    event.preventDefault();

    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const message = document.getElementById("message").value.trim();

    if (name === "" || email === "" || message === "") {
        alert("Please fill in all fields!");
    }
    else {
        alert("Thank you for contacting FURRY BUDDY!");

        contactForm.reset();
    }

});
// Display current year
document.getElementById("year").textContent =
    new Date().getFullYear();

// Back to Top button
const topButton = document.getElementById("back-to-top");

topButton.addEventListener("click", function() {
    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
});