//caculate ticket fare(routes.html)
function calculatefare() {
        var destination = document.getElementById("destination").value;
        var passengers = Number(document.getElementById("passengers").value);
        var output = document.getElementById("total-fare");
        var price = 0;

        if (passengers < 1 || passengers > 50) {
            output.textContent="please enter between 1 and 50 passengers.";
            return;
        }

        if (destination === "mbarara") {
            price = 40000;
        }
        else if (destination === "fortportal"){
            price = 45000;
        }
        else if(destination === "kabale"){
            price = 50000;
        }
        else if(destination === "mbale"){
            price = 25000;
        }
        
        var total = price * passengers;

        if (passengers>= 5) {
            total = total-(total*0.10);
            output.textContent ="Total Fare: UGX"  + total + "(10% discount included)";
        }
        else{
            output.textContent = "Total Fare: UGX" + total;
        }

    }
//filter Bus schedule(routes.html)
function filterschedule(time) {
    var rows = document.querySelectorAll("tbody tr");
    var status = document.getElementById("filter-status");

    for (var i = 0; i < rows.length; i++) {
        var rowTime = rows[i].getAttribute("data-time");

        if (time ==="all" || rowTime === time) {
            rows[i].style.display = "";
        }else{
            rows[i].style.display = "none";
        }
    }

    if (time === "all") {
        status.textContent = "showing all daily routes.";
    }else if (time === "morning") {
        status.textContent = "show morning departures.";
    }else if (time === "evening") {
        status.textContent = "showing afternoon/night departures.";
    }
}
// contact form message(contact.html)
var form = document.querySelector("form");

if (form) {
    form.onsubmit = function(event){
        var name = document.getElementById("name").value;
        alert("Thank you" + name + "!Your booking request has been received.");
    };
}


