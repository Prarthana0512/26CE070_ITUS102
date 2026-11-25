
// Shopping Cart Variables
let total = 0;
let cartCount = 0;

// 1. Change Theme using DOM
function changeTheme() {
    document.body.classList.toggle("dark");
}

// 2. Add Products to Cart
function addToCart(name, price) {

    let cart = document.getElementById("cartList");

    // Remove empty cart message
    if (cartCount == 0) {
        cart.innerHTML = "";
    }

    // Create new list element
    let item = document.createElement("li");

    item.innerHTML = name + " - ₹" + price;

    cart.appendChild(item);

    total = total + price;
    cartCount++;

    document.getElementById("total").innerHTML = total;

    document.getElementById("message").innerHTML =
    name + " added to cart successfully!";
}

// 3. Clear Shopping Cart
function clearCart() {

    document.getElementById("cartList").innerHTML =
    "<li>Your cart is empty.</li>";

    total = 0;
    cartCount = 0;

    document.getElementById("total").innerHTML = total;

    document.getElementById("message").innerHTML =
    "Your cart has been cleared.";
}

// 4. Mouseover and Mouseout Events
let heading = document.getElementById("heading");

heading.addEventListener("mouseover", function() {
    heading.style.color = "yellow";
});

heading.addEventListener("mouseout", function() {
    heading.style.color = "white";
});

// 5. Double Click Event
let message = document.getElementById("message");

message.addEventListener("dblclick", function() {
    message.innerHTML = "Welcome to ShopEase! Happy Shopping!";
});

// 6. Keyboard Events
let search = document.getElementById("searchBox");

search.addEventListener("keydown", function() {
    document.getElementById("keyMessage").innerHTML =
    "You are typing...";
});

search.addEventListener("keyup", function() {
    document.getElementById("keyMessage").innerHTML =
    "You searched for: " + search.value;
});

// 7. Change Event
let category = document.getElementById("category");

category.addEventListener("change", function() {

    document.getElementById("categoryMessage").innerHTML =
    "Selected Category: " + category.value;

});

// 8. Submit Feedback
function submitFeedback() {

    let name = document.getElementById("customerName").value;
    let feedback = document.getElementById("feedbackText").value;

    if (name == "" || feedback == "") {
        document.getElementById("feedbackMessage").innerHTML =
        "Please fill all the fields.";
    }
    else {
        document.getElementById("feedbackMessage").innerHTML =
        "Thank you " + name + " for your feedback!";
    }
}

// 9. Create New HTML Element
function addOffer() {

    let offer = document.createElement("p");

    offer.id = "newOffer";

    offer.innerHTML = "Special Offer! Get 10% discount on shopping.";

    document.getElementById("offerArea").appendChild(offer);
}

// 10. Remove HTML Element
function removeOffer() {

    let offer = document.getElementById("newOffer");

    if (offer != null) {
        offer.remove();
    }
}

// 11. Using getElementsByClassName()
let products = document.getElementsByClassName("product");

console.log("Total Products: " + products.length);

// 12. Using getElementsByTagName()
let buttons = document.getElementsByTagName("button");

console.log("Total Buttons: " + buttons.length);

// 13. Using querySelector()
let firstProduct = document.querySelector(".product");

console.log(firstProduct);

// 14. Using querySelectorAll()
let allProducts = document.querySelectorAll(".product");

console.log("All Products: " + allProducts.length);

// 15. Using getElementById()
let title = document.getElementById("heading");

console.log(title.innerHTML);
