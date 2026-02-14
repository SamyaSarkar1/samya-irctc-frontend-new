const toggle = document.getElementById("themeToggle");

/* 🌆 Auto Day / Night */
const hour = new Date().getHours();
document.body.classList.add(hour >= 6 && hour < 18 ? "day" : "night");

/* 🌓 Manual Toggle */
toggle.addEventListener("click", () => {
    document.body.classList.toggle("day");
    document.body.classList.toggle("night");
});

/* 📦 Load Booking Data */
const bookingData = JSON.parse(localStorage.getItem("bookingData"));
const user = JSON.parse(localStorage.getItem("irctcUser"));

if (!bookingData || !user) {
    alert("Booking details missing!");
    window.location.href = "index.html";
}

/* 🎟 Generate Fake PNR */
const pnr = "PNR" + Math.floor(100000 + Math.random() * 900000);

document.getElementById("confirmationBox").innerHTML = `
    <h3 style="color:green;">🎉 Ticket Booked Successfully</h3>
    <p><b>Passenger:</b> ${bookingData.passengerName}</p>
    <p><b>Train No:</b> ${bookingData.trainId}</p>
    <p><b>Seat Preference:</b> ${bookingData.seatPreference}</p>
    <p><b>PNR Number:</b> ${pnr}</p>
    <p><b>Status:</b> CONFIRMED</p>
`;

/* 🏠 Go Home */
function goHome() {
    window.location.href = "index.html";
}
