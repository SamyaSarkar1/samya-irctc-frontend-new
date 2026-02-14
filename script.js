import { BASE_URL } from "./config.js";

const result = document.getElementById("result");
const loader = document.getElementById("loader");
const searchBtn = document.getElementById("searchBtn");
const sourceInput = document.getElementById("source");
const destinationInput = document.getElementById("destination");

/* =========================
   SEARCH TRAINS (BACKEND)
========================= */
searchBtn.addEventListener("click", async () => {
    const source = sourceInput.value.trim();
    const destination = destinationInput.value.trim();

    if (!source || !destination) {
        alert("Please enter source and destination");
        return;
    }

    loader.classList.remove("hidden");
    result.innerHTML = "";

    try {
        const response = await fetch(
            `${BASE_URL}/api/trains?source=${encodeURIComponent(source)}&destination=${encodeURIComponent(destination)}`
        );

        if (!response.ok) {
            throw new Error("Failed to fetch trains");
        }

        const trains = await response.json();

        if (trains.length === 0) {
            result.innerHTML = `
                <tr>
                    <td colspan="5">No trains found</td>
                </tr>
            `;
        } else {
            showTrains(trains);
        }

    } catch (error) {
        alert("Error connecting to backend");
        console.error(error);
    } finally {
        loader.classList.add("hidden");
    }
});

/* =========================
   DISPLAY TRAINS
========================= */
function showTrains(trains) {
    trains.forEach(train => {
        result.innerHTML += `
            <tr>
                <td>${train.trainNo}</td>
                <td>${train.trainName}</td>
                <td>${train.source}</td>
                <td>${train.destination}</td>
                <td>
                    <button onclick="bookTrain(${train.trainNo})">
                        Book
                    </button>
                </td>
            </tr>
        `;
    });
}

/* =========================
   BOOK TRAIN
========================= */
window.bookTrain = function (trainNo) {
    localStorage.setItem("selectedTrain", trainNo);
    window.location.href = "passenger.html";
};
