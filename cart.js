const cartItemsDiv = document.getElementById("cartItems");
const grandTotal = document.getElementById("grandTotal");

let cart = JSON.parse(localStorage.getItem("cart")) || [];

let total = 0;

if(cart.length === 0){

    cartItemsDiv.innerHTML = `
        <h2 style="text-align:center;color:gray;margin-top:100px;">
            Your Cart is Empty 🛒
        </h2>
    `;

}else{

    cart.forEach((item,index)=>{

        total += item.price * item.qty;

        cartItemsDiv.innerHTML += `

        <div class="cart-item">

            <img src="${item.image}" class="cart-img">

            <div class="details">

                <h3>${item.name}</h3>

                <p>₹${item.price}</p>

                <p>Quantity : ${item.qty}</p>

            </div>

            <button onclick="removeItem(${index})">
                Remove
            </button>

        </div>

        `;

    });

}

grandTotal.innerText = "₹" + total;

function removeItem(index){

    cart.splice(index,1);

    localStorage.setItem("cart",JSON.stringify(cart));

    location.reload();

}
document.getElementById("checkoutBtn").addEventListener("click", function () {

    window.location.href = "checkout.html";

});