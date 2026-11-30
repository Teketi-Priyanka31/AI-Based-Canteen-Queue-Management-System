// ==========================================
// GET CURRENT ORDER
// ==========================================

const order = JSON.parse(
    localStorage.getItem("currentOrder")
);


// ==========================================
// CHECK ORDER
// ==========================================

if(!order){

    alert("No recent order found.");

    window.location.href = "student_home.html";

}else{


    // ======================================
    // ORDER ID
    // ======================================

    document.getElementById("orderId").innerText =
        order.orderId;


    // ======================================
    // TOKEN
    // ======================================

    document.getElementById("token").innerText =
        order.token;


    // ======================================
    // PAYMENT MODE
    // ======================================

    document.getElementById("paymentMode").innerText =
        order.paymentMode;


    // ======================================
    // AMOUNT
    // ======================================

    document.getElementById("amount").innerText =
        "₹" + order.total;


    // ======================================
    // STATUS
    // ======================================

    document.getElementById("status").innerText =
        "🟡 " + order.status;


    // ======================================
    // ESTIMATED WAIT
    // ======================================

    document.getElementById("waitTime").innerText =
        "10 Minutes";

}


// ==========================================
// PAGE LOADED
// ==========================================

console.log("Order Successful Page Loaded");