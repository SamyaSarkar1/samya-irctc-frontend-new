const toggle = document.getElementById("themeToggle");

/* 🌆 Auto Day / Night */
const hour = new Date().getHours();
document.body.classList.add(hour >= 6 && hour < 18 ? "day" : "night");

/* 🌓 Manual Toggle */
toggle.addEventListener("click", () => {
    document.body.classList.toggle("day");
    document.body.classList.toggle("night");
});

/* 📦 Load Booking Summary */
const bookingData = JSON.parse(localStorage.getItem("bookingData"));

if (!bookingData) {
    alert("No booking data found!");
    window.location.href = "index.html";
}

document.getElementById("summary").innerHTML = `
    <p><b>Train No:</b> ${bookingData.trainId}</p>
    <p><b>Passenger:</b> ${bookingData.passengerName}</p>
    <p><b>Seat:</b> ${bookingData.seatPreference}</p>
    <p><b>Amount:</b> ₹750</p>
`;

/* 💰 Dummy Payment */
document.getElementById("payBtn").addEventListener("click", () => {
    const method = document.getElementById("paymentMethod").value;

    if (!method) {
        alert("Please select a payment method");
        return;
    }

    document.getElementById("paymentMsg").innerHTML =
        "<p style='color:green;'>Payment successful! Redirecting...</p>";

    setTimeout(() => {
        window.location.href = "confirmation.html";
    }, 1500);
});
