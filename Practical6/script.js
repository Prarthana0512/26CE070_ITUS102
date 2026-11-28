
alert("JavaScript Connected Successfully!");

// 1. Change Theme

function changeTheme() {
    document.body.classList.toggle("dark");

    if (document.body.classList.contains("dark")) {
        localStorage.setItem("theme", "dark");
    } else {
        localStorage.setItem("theme", "light");
    }
}

// Restore Theme
if (localStorage.getItem("theme") === "dark") {
    document.body.classList.add("dark");
}


// 2. Submit Visitor Name

function saveVisitor() {
    let name = document.getElementById("visitorName").value;

    if (name.trim() === "") {
        alert("Please enter your name!");
    } else {
        sessionStorage.setItem("visitor", name);

        document.getElementById("welcome").innerHTML =
            "Welcome, " + name + "!";
    }
}

// Restore Visitor
let savedName = sessionStorage.getItem("visitor");

if (savedName !== null) {
    document.getElementById("welcome").innerHTML =
        "Welcome back, " + savedName + "!";
}


// 3. Save Destination

function saveDestination() {
    let place = document.getElementById("destination").value;

    localStorage.setItem("destination", place);

    document.getElementById("selected").innerHTML =
        "Selected Destination: " + place;
}

// Restore Destination
let savedPlace = localStorage.getItem("destination");

if (savedPlace) {
    document.getElementById("destination").value = savedPlace;

    document.getElementById("selected").innerHTML =
        "Selected Destination: " + savedPlace;
}


// 4. setTimeout

setTimeout(function() {
    document.getElementById("offer").innerHTML =
        "Special Offer! Get 20% discount on your trip!";
}, 3000);


// 5. setInterval

let count = 0;

setInterval(function() {
    count++;

    document.getElementById("updates").innerHTML =
        "You have " + count + " new updates.";
}, 5000);


// 6. Callback Function

function showMessage(callback) {
    document.getElementById("bookingMessage").innerHTML =
        "Processing your booking...";

    setTimeout(function() {
        callback();
    }, 2000);
}

function bookingSuccess() {
    document.getElementById("bookingMessage").innerHTML =
        "Booking request completed successfully!";
}

function bookTrip() {
    showMessage(bookingSuccess);
}


// 7. Fetch API

async function loadPackages() {

    document.getElementById("message").innerHTML =
        "Loading packages...";

    try {
        let response = await fetch("destinations.json");

        if (!response.ok) {
            throw new Error("JSON file not found!");
        }

        let data = await response.json();

        displayPackages(data);

        document.getElementById("message").innerHTML =
            "Packages loaded successfully!";

    } catch (error) {
        document.getElementById("message").innerHTML =
            "Error loading packages: " + error.message;
    }
}


// 8. Display Packages

function displayPackages(data) {

    let output = "";

    for (let i = 0; i < data.length; i++) {

        output += `
            <div class="package">
                <h3>${data[i].name}</h3>
                <p>${data[i].description}</p>
                <p>Price: ₹${data[i].price}</p>
            </div>
        `;
    }

    document.getElementById("packages").innerHTML = output;
}
