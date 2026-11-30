// ==========================================
// CHECK ADMIN LOGIN
// ==========================================

const adminLoggedIn =
    localStorage.getItem("adminLoggedIn");

if(adminLoggedIn !== "true"){

    window.location.href =
        "admin_register.html";

}


// ==========================================
// LOGOUT
// ==========================================

function logoutAdmin(){

    localStorage.removeItem("adminLoggedIn");

    window.location.href =
        "admin_login.html";

}


// ==========================================
// OPEN FOOD MANAGEMENT
// ==========================================

function openFoodManagement(){

    window.location.href =
        "food_management.html";

}


// ==========================================
// DASHBOARD ORDER COUNTS
// ==========================================

function updateDashboardCounts(){

    const orders =
        JSON.parse(
            localStorage.getItem("orderHistory")
        ) || [];


    let preparing = 0;

    let ready = 0;

    let collected = 0;


    orders.forEach(function(order){

        if(order.status === "Preparing"){

            preparing++;

        }

        else if(order.status === "Ready for Pickup"){

            ready++;

        }

        else if(order.status === "Collected"){

            collected++;

        }

    });


    document.getElementById(
        "todayOrders"
    ).innerText = orders.length;


    document.getElementById(
        "preparingOrders"
    ).innerText = preparing;


    document.getElementById(
        "readyOrders"
    ).innerText = ready;


    document.getElementById(
        "collectedOrders"
    ).innerText = collected;

}


// ==========================================
// LOAD DASHBOARD
// ==========================================

updateDashboardCounts();