// ==============================
// Quantity (+ / -)
// ==============================

const cards = document.querySelectorAll(".card");

cards.forEach((card) => {

    const minusBtn = card.querySelector(".quantity button:first-child");
    const plusBtn = card.querySelector(".quantity button:last-child");
    const qtyText = card.querySelector(".quantity span");

    let qty = 1;

    plusBtn.addEventListener("click", () => {
        qty++;
        qtyText.innerText = qty;
    });

    minusBtn.addEventListener("click", () => {
        if (qty > 1) {
            qty--;
            qtyText.innerText = qty;
        }
    });

});


// ==============================
// Add to Cart (with localStorage)
// ==============================

let totalCartItems = 0;

const cartCount = document.getElementById("cartCount");

// Previous cart count load
let cart = JSON.parse(localStorage.getItem("cart")) || [];

cart.forEach(item => {
    totalCartItems += item.qty;
});

cartCount.innerText = totalCartItems;

const cartButtons = document.querySelectorAll(".cart-btn");

cartButtons.forEach((button) => {

    button.addEventListener("click", () => {

        const card = button.parentElement;

        const name = card.querySelector("h3").innerText;

        const price = parseInt(
            card.querySelector("h4").innerText.replace("₹","")
        );

        const image = card.querySelector("img").src;

        const qty = parseInt(
            card.querySelector(".quantity span").innerText
        );

        // Check if already exists
        let existingItem = cart.find(item => item.name === name);

        if(existingItem){

            existingItem.qty += qty;

        }else{

            cart.push({
                name:name,
                price:price,
                image:image,
                qty:qty
            });

        }

        // Save cart
        localStorage.setItem("cart", JSON.stringify(cart));

        // Update cart count
        totalCartItems += qty;
        cartCount.innerText = totalCartItems;

        // Button animation
        button.innerHTML =
        '<i class="fa-solid fa-check"></i> Added';

        button.style.background="#28a745";

        setTimeout(()=>{

            button.innerHTML =
            '<i class="fa-solid fa-cart-shopping"></i> Add to Cart';

            button.style.background="#ff7a00";

        },1000);

    });

});


// ==============================
// Search Food
// ==============================

const searchInput = document.querySelector(".search input");

searchInput.addEventListener("keyup", function(){

    const value = this.value.toLowerCase();

    cards.forEach((card)=>{

        const foodName = card.querySelector("h3").innerText.toLowerCase();

        if(foodName.includes(value)){

            card.style.display="block";

        }else{

            card.style.display="none";

        }

    });

});


// ==============================
// Category Show / Hide
// ==============================

function showCategory(category, element){

    // Hide all sections
    document.querySelectorAll(".menu-section").forEach(section=>{
        section.style.display="none";
    });

    // Show selected section
    document.getElementById(category).style.display="block";

    // Active sidebar
    document.querySelectorAll(".sidebar li").forEach(item=>{
        item.classList.remove("active");
    });

    element.classList.add("active");

}