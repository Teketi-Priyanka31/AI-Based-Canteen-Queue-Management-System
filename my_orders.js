const previousOrders = document.getElementById("previousOrders");
const toggleBtn = document.getElementById("toggleBtn");

function toggleOrders() {

    if (previousOrders.style.display === "none" || previousOrders.style.display === "") {

        previousOrders.style.display = "block";
        toggleBtn.innerHTML = "▲ Hide Previous Orders";

    } else {

        previousOrders.style.display = "none";
        toggleBtn.innerHTML = "▼ View Previous Orders";

    }

}