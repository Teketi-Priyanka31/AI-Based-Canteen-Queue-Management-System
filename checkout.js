// ==========================================
// GET REGISTERED STUDENT DETAILS
// ==========================================

const student = JSON.parse(
    localStorage.getItem("registeredStudent")
);

if(student){

    document.getElementById("studentName").innerText =
        student.name || "";

    document.getElementById("studentPhone").innerText =
        student.phone || "";

    document.getElementById("studentDepartment").innerText =
        student.branch || "";

}


// ==========================================
// GET CART DATA
// ==========================================

let cart = JSON.parse(
    localStorage.getItem("cart")
) || [];

const orderItems =
    document.getElementById("orderItems");

const orderTotal =
    document.getElementById("orderTotal");


// ==========================================
// CHECK CART
// ==========================================

if(cart.length === 0){

    orderItems.innerHTML = `
        <tr>
            <td colspan="3"
                style="text-align:center;color:gray;padding:20px;">
                Your cart is empty 🛒
            </td>
        </tr>
    `;

    orderTotal.innerText = "₹0";

}else{

    let total = 0;


    // ======================================
    // DISPLAY CART ITEMS
    // ======================================

    cart.forEach(function(item){

        const itemTotal =
            item.price * item.qty;

        total += itemTotal;


        orderItems.innerHTML += `
            <tr>

                <td>
                    ${item.name}
                </td>

                <td>
                    ${item.qty}
                </td>

                <td>
                    ₹${itemTotal}
                </td>

            </tr>
        `;

    });


    // Display total

    orderTotal.innerText =
        "₹" + total;

}


// ==========================================
// CONFIRM ORDER
// ==========================================

document.getElementById("confirmBtn")
.addEventListener("click", function(){


    // ======================================
    // CHECK TERMS
    // ======================================

    const agree =
        document.querySelector(".agree input");


    if(!agree.checked){

        alert(
            "Please accept the terms before confirming your order."
        );

        return;

    }


    // ======================================
    // CHECK CART
    // ======================================

    if(cart.length === 0){

        alert("Your cart is empty.");

        window.location.href =
            "menu.html";

        return;

    }


    // ======================================
    // CALCULATE TOTAL
    // ======================================

    let total = 0;


    cart.forEach(function(item){

        total +=
            item.price * item.qty;

    });


    // ======================================
    // GET PAYMENT MODE
    // ======================================

    const payment =
        document.querySelector(
            'input[name="payment"]:checked'
        );


    const paymentMode =
        payment
        ? payment.value
        : "Cash at Counter";


    // ======================================
    // GENERATE ORDER ID
    // ======================================

    const orderId =
        "ORD" +
        Math.floor(
            1000 + Math.random() * 9000
        );


    // ======================================
    // GENERATE TOKEN NUMBER
    // ======================================

    const token =
        "T" +
        String(
            Math.floor(
                1 + Math.random() * 999
            )
        ).padStart(3, "0");


    // ======================================
    // CREATE ORDER OBJECT
    // ======================================

    const order = {

        orderId: orderId,

        token: token,

        studentName:
            student ? student.name : "",

        phone:
            student ? student.phone : "",

        department:
            student ? student.branch : "",

        items: cart,

        total: total,

        paymentMode: paymentMode,

        status: "Preparing",

        date:
            new Date().toLocaleDateString("en-IN")

    };


    // ======================================
    // SAVE CURRENT ORDER
    // ======================================

    localStorage.setItem(
        "currentOrder",
        JSON.stringify(order)
    );


    // ======================================
    // SAVE ORDER HISTORY
    // ======================================

    let orderHistory =
        JSON.parse(
            localStorage.getItem("orderHistory")
        ) || [];


    orderHistory.unshift(order);


    localStorage.setItem(
        "orderHistory",
        JSON.stringify(orderHistory)
    );


    // ======================================
    // CLEAR CART
    // ======================================

    localStorage.removeItem("cart");


    // ======================================
    // GO TO ORDER SUCCESS PAGE
    // ======================================

    window.location.href =
        "order_success.html";

});