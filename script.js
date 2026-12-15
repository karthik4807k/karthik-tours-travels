console.log("Karthik Tours & Travels Website Loaded!");

const cards = document.querySelectorAll(".card");

cards.forEach(function(card) {
    card.addEventListener("click", function() {
        alert("Contact us to book this service!");
    });
});

const bookingForm = document.getElementById("bookingForm");

bookingForm.addEventListener("submit", function(event) {
    event.preventDefault();

    const name = document.getElementById("customerName").value.trim();
    const phone = document.getElementById("customerPhone").value.trim();
    const vehicle = document.getElementById("vehicle").value;
    const destination = document.getElementById("destination").value.trim();

    if (!/^[0-9]{10}$/.test(phone)) {
        alert("Please enter a valid 10-digit phone number.");
        return;
    }

    const message =
        "Hello Karthik Tours & Travels! I want to book a taxi.\n" +
        "Name: " + name + "\n" +
        "Phone: " + phone + "\n" +
        "Vehicle: " + vehicle + "\n" +
        "Destination: " + destination;

        const whatsappNumber = "9110422051"; 
// Replace with your 10-digit mobile number after 91

const whatsappURL =
    "https://wa.me/" + whatsappNumber +
    "?text=" + encodeURIComponent(message);

document.getElementById("formMessage").textContent =
    "Opening WhatsApp...";

window.open(whatsappURL, "_blank");
});
