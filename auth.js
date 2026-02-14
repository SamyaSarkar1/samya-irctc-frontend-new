import { BASE_URL } from "./config.js";

/* =========================
   THEME HANDLING
========================= */
const toggle = document.getElementById("themeToggle");

const hour = new Date().getHours();
document.body.classList.add(hour >= 6 && hour < 18 ? "day" : "night");

if (toggle) {
    toggle.addEventListener("click", () => {
        document.body.classList.toggle("day");
        document.body.classList.toggle("night");
    });
}

/* =========================
   REGISTER (BACKEND)
========================= */
const registerBtn = document.getElementById("registerBtn");

if (registerBtn) {
    registerBtn.addEventListener("click", async () => {
        const name = document.getElementById("regName").value.trim();
        const email = document.getElementById("regEmail").value.trim();
        const password = document.getElementById("regPassword").value;

        if (!name || !email || !password) {
            alert("Please fill all fields");
            return;
        }

        try {
            const response = await fetch(`${BASE_URL}/api/auth/register`, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({ name, email, password })
            });

            if (response.ok) {
                alert("Registration successful");
                window.location.href = "login.html";
            } else {
                alert("Registration failed");
            }
        } catch (error) {
            alert("Backend not reachable");
        }
    });
}

/* =========================
   LOGIN (BACKEND)
========================= */
const loginBtn = document.getElementById("loginBtn");

if (loginBtn) {
    loginBtn.addEventListener("click", async () => {
        const email = document.getElementById("loginEmail").value.trim();
        const password = document.getElementById("loginPassword").value;

        if (!email || !password) {
            alert("Please enter email and password");
            return;
        }

        try {
            const response = await fetch(`${BASE_URL}/api/auth/login`, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({ email, password })
            });

            if (response.ok) {
                const data = await response.json();

                // Save token for future requests
                localStorage.setItem("token", data.token);

                alert("Login successful");
                window.location.href = "payment.html";
            } else {
                alert("Invalid email or password");
            }
        } catch (error) {
            alert("Backend not reachable");
        }
    });
}
