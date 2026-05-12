// Check login status
window.addEventListener("load", () => {
    if(sessionStorage.getItem("loggedIn") !== "true"){
        window.location.href = "index.html";
    }
});

// ===============================
// BUY NOW BUTTON
// ===============================

const buyButtons = document.querySelectorAll(".product-bottom button");
const cart = document.querySelector(".cart");

let cartCount = 0;

buyButtons.forEach(button => {

    button.addEventListener("click", () => {

        cartCount++;

        cart.innerHTML = 🛒 Cart (${cartCount});

        button.innerText = "ADDED ✓";
        button.style.background = "green";

        setTimeout(() => {
            button.innerText = "DETAILS";
            button.style.background = "black";
        }, 1500);

    });

});

// ===============================
// HERO BUTTON
// ===============================

const heroButton = document.querySelector(".hero-text button");

heroButton.addEventListener("click", () => {

    alert("BMW M4 added to your cart!");

    cartCount++;

    cart.innerHTML = 🛒 Cart (${cartCount});

});

// ===============================
// PRODUCT CARD ANIMATION
// ===============================

const cards = document.querySelectorAll(".product-card");

cards.forEach(card => {

    card.addEventListener("mouseenter", () => {

        card.style.transform = "scale(1.03)";
        card.style.transition = "0.3s";

    });

    card.addEventListener("mouseleave", () => {

        card.style.transform = "scale(1)";

    });

});

// ===============================
// CATEGORY CLICK
// ===============================

const categories = document.querySelectorAll(".category-box");

categories.forEach(category => {

    category.addEventListener("click", () => {

        const categoryName = category.querySelector("h3").innerText;

        alert(Opening ${categoryName} category);

    });

});

// ===============================
// NAVBAR ACTIVE EFFECT
// ===============================

const navLinks = document.querySelectorAll("nav a");

navLinks.forEach(link => {

    link.addEventListener("click", () => {

        navLinks.forEach(item => {
            item.style.color = "white";
        });

        link.style.color = "red";

    });

});

// ===============================
// FAKE SEARCH FEATURE
// ===============================

const searchInput = document.createElement("input");

searchInput.placeholder = "Search cars...";
searchInput.style.padding = "10px";
searchInput.style.marginLeft = "20px";
searchInput.style.border = "none";
searchInput.style.borderRadius = "5px";

document.querySelector(".navbar").appendChild(searchInput);

searchInput.addEventListener("keyup", () => {

    const searchValue = searchInput.value.toLowerCase();

    cards.forEach(card => {

        const productName = card.querySelector("h3").innerText.toLowerCase();

        if(productName.includes(searchValue)){
            card.style.display = "block";
        } else {
            card.style.display = "none";
        }

    });

});

// ===============================
// LOGOUT BUTTON
// ===============================

const logoutBtn = document.createElement("button");

logoutBtn.innerText = "Logout";

logoutBtn.style.marginLeft = "15px";
logoutBtn.style.padding = "10px 15px";
logoutBtn.style.border = "none";
logoutBtn.style.background = "white";
logoutBtn.style.cursor = "pointer";
logoutBtn.style.borderRadius = "5px";

document.querySelector(".navbar").appendChild(logoutBtn);

logoutBtn.addEventListener("click", () => {

    sessionStorage.removeItem("loggedIn");

    window.location.href = "login.html";

});