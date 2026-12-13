
// =====================================
// 1. DROPDOWN MENU
// =====================================

let menus = document.querySelectorAll(".has-submenu");

for (let i = 0; i < menus.length; i++) {

    menus[i].addEventListener("mouseenter", function () {

        let submenu = menus[i].querySelector(".submenu-nav");

        if (submenu) {
            submenu.style.visibility = "visible";
            submenu.style.opacity = "1";
            submenu.style.pointerEvents = "auto";
        }

    });

    menus[i].addEventListener("mouseleave", function () {

        let submenu = menus[i].querySelector(".submenu-nav");

        if (submenu) {
            submenu.style.visibility = "hidden";
            submenu.style.opacity = "0";
            submenu.style.pointerEvents = "none";
        }

    });

}


// =====================================
// 2. SEARCH BUTTON
// =====================================

let search = document.querySelector(".shopping-search-btn");
let searchBox = document.querySelector(".offcanvas.offcanvas-top");
let searchClose = document.querySelector(".search-close");

if (search && searchBox) {

    search.addEventListener("click", function () {
        searchBox.classList.add("showsearch");
    });

}

if (searchClose && searchBox) {

    searchClose.addEventListener("click", function () {
        searchBox.classList.remove("showsearch");
    });

}


// =====================================
// 3. SHOPPING CART PANEL
// =====================================

let cartButton = document.querySelector(".shopping-cart-btn");
let cartBox = document.querySelector(".aside-cart-wrapper");
let cartClose = document.querySelector(".btn-aside-cart-close");

if (cartButton && cartBox) {

    cartButton.addEventListener("click", function () {
        cartBox.classList.add("showsearch");
    });

}

if (cartClose && cartBox) {

    cartClose.addEventListener("click", function () {
        cartBox.classList.remove("showsearch");
    });

}


// =====================================
// 4. PRODUCT FILTERING
// =====================================

let products = document.querySelectorAll(".isotope-item");

function showProducts(category) {

    for (let i = 0; i < products.length; i++) {

        if (category == "all") {

            products[i].style.display = "block";

        } else if (products[i].classList.contains(category)) {

            products[i].style.display = "block";

        } else {

            products[i].style.display = "none";

        }

    }

}

function showalltools() {
    showProducts("all");
}

function shownewtools() {
    showProducts("new");
}

function showbesttools() {
    showProducts("best");
}

function showsfeaturetools() {
    showProducts("feature");
}

function showselltools() {
    showProducts("sell");
}


// =====================================
// 5. ACTIVE FILTER BUTTON
// =====================================

function setActiveTab(clickedButton) {

    let buttons = document.querySelectorAll(".isotope-filter button");

    for (let i = 0; i < buttons.length; i++) {
        buttons[i].classList.remove("active");
    }

    clickedButton.classList.add("active");

}


// =====================================
// 6. WISHLIST
// =====================================

let wishProducts = document.querySelectorAll(".product-action-modal");
let quickView = document.querySelector(".product-cart-view-modal");

function wishbtn() {

    if (wishProducts.length > 0) {
        wishProducts[0].classList.add("show");
    }

    if (quickView) {
        quickView.classList.remove("show");
    }

}

function wishclose() {

    if (wishProducts.length > 0) {
        wishProducts[0].classList.remove("show");
    }

}


// =====================================
// 7. ADD PRODUCT TO CART
// =====================================

let cartList = document.querySelector(".aside-cart-product-list");

function cartshow() {

    if (wishProducts.length > 1) {
        wishProducts[1].classList.add("show");
    }

    if (quickView) {
        quickView.classList.remove("show");
    }

    if (cartList) {

        cartList.innerHTML +=
            '<li class="aside-cart-product-list-item">' +

            '<a href="#/" onclick="Remove(this)" class="remove">×</a>' +

            '<span class="product-title">Quickiin Mens shoes</span>' +

            '<span class="product-price">1 × £20.00</span>' +

            '</li>';

    }

}

function Remove(button) {
    button.parentElement.remove();
}

function cartclose() {

    if (wishProducts.length > 1) {
        wishProducts[1].classList.remove("show");
    }

}


// =====================================
// 8. PRODUCT QUICK VIEW
// =====================================

function productshow() {

    if (quickView) {
        quickView.classList.add("show");
    }

}

function productclose() {

    if (quickView) {
        quickView.classList.remove("show");
    }

}


// =====================================
// 9. PRODUCT QUANTITY
// =====================================

let quantity = document.querySelector(".pro-qty input");
let decrease = document.querySelector(".dec");
let increase = document.querySelector(".inc");

let count = 1;

if (decrease && quantity) {

    decrease.addEventListener("click", function () {

        if (count > 1) {

            count = count - 1;
            quantity.value = count;

        }

    });

}

if (increase && quantity) {

    increase.addEventListener("click", function () {

        count = count + 1;
        quantity.value = count;

    });

}
