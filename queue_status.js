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

    alert("No active order found.");

    window.location.href = "student_home.html";

}else{


    // ======================================
    // TOKEN NUMBER
    // ======================================

    document.querySelector(".token").innerText =
        order.token;


    // ======================================
    // CURRENT STATUS
    // ======================================

    const statusElement =
        document.querySelector(".status");


    if(order.status === "Preparing"){

        statusElement.innerText =
            "🟡 Preparing";

    }

    else if(order.status === "Ready for Pickup"){

        statusElement.innerText =
            "🟢 Ready for Pickup";

    }

    else if(order.status === "Collected"){

        statusElement.innerText =
            "✔ Collected";

    }

    else{

        statusElement.innerText =
            order.status;

    }

}


// ==========================================
// PAGE LOADED
// ==========================================

console.log("Queue Status Loaded");