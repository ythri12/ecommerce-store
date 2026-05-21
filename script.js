const searchBtn = document.getElementById("searchBtn");

searchBtn.addEventListener("click", () => {

    const searchInput = document
    .getElementById("searchInput")
    .value
    .toLowerCase();

    const products = document
    .querySelectorAll(".product-card");

    products.forEach(product => {

        const productName = product
        .querySelector("h2")
        .innerText
        .toLowerCase();

        if(productName.includes(searchInput)){
            product.style.display = "block";
        }
        else{
            product.style.display = "none";
        }

    });

});

let cartCount = 0;

const cartDisplay = document.getElementById("cart-count");

const cartButtons = document.querySelectorAll(".cart-btn");

cartButtons.forEach(button => {

    button.addEventListener("click", () => {

        cartCount++;

        cartDisplay.innerText = "Cart: " + cartCount;

    });

});