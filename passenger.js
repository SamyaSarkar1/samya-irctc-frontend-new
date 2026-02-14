const toggle = document.getElementById("themeToggle");

/* 🌆 Auto Day / Night */
const hour = new Date().getHours();
document.body.classList.add(hour >= 6 && hour < 18 ? "day" : "night");

/* 🌓 Manual Toggle */
toggle.addEventListener("click", () => {
    document.body.classList.toggle("day");
    document.body.classList.toggle("night");
});

/* 🎟 Confirm Booking */
document.getElementById("confirmBooking").addEventListener("click", () => {

    const name = document.getElementById("passengerName").value.trim();
    const age = document.getElementById("passengerAge").value;
    const gender = document.getElementById("passengerGender").value;
    const seat = document.getElementById("seatPreference").value;

    if (!name || !age || !gender || !seat) {
        alert("Please fill all passenger details");
        return;
    }

    const selectedTrain = localStorage.getItem("selectedTrain");

    if (!selectedTrain) {
        alert("No train selected!");
        return;
    }

    const bookingData = {
        trainId: selectedTrain,
        passengerName: name,
        age: age,
        gender: gender,
        seatPreference: seat
    };

    localStorage.setItem("bookingData", JSON.stringify(bookingData));

    document.getElementById("bookingResult").innerHTML = `
        <h3>✅ Passenger Details Saved</h3>
        <p><b>${name}</b> (${age}, ${gender})</p>
        <p>Seat Preference: <b>${seat}</b></p>
        <p>Status: Redirecting to Login...</p>
    `;

    /* ⏩ Redirect to Login */
    setTimeout(() => {
        window.location.href = "login.html";
    }, 1500);
});
