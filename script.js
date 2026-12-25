
document.addEventListener("DOMContentLoaded", function () {

    // =================================
    // 1. FARMER REGISTRATION
    // =================================

    const farmerForm = document.getElementById("farmerForm");

    if (farmerForm) {

        farmerForm.addEventListener("submit", function (event) {

            event.preventDefault();

            const name = document.getElementById("farmerName").value.trim();
            const phone = document.getElementById("farmerPhone").value.trim();
            const village = document.getElementById("farmerVillage").value.trim();
            const crop = document.getElementById("farmerCrop").value.trim();

            const message = document.getElementById("farmerMessage");

            message.textContent = "Registration Successful! 🌱";

            console.log("Farmer Details:", {
                name,
                phone,
                village,
                crop
            });

            farmerForm.reset();

        });

    }


    // =================================
    // 2. SIGN UP
    // =================================

    const signupForm = document.getElementById("signupForm");

    if (signupForm) {

        signupForm.addEventListener("submit", function (event) {

            event.preventDefault();

            const name = document.getElementById("signupName").value.trim();
            const email = document.getElementById("signupEmail").value.trim().toLowerCase();
            const phone = document.getElementById("signupPhone").value.trim();

            const password = document.getElementById("signupPassword").value;
            const confirmPassword = document.getElementById("confirmPassword").value;

            const message = document.getElementById("signupMessage");

            if (password !== confirmPassword) {
                message.textContent = "Passwords do not match!";
                return;
            }

            const user = {
                name: name,
                email: email,
                phone: phone,
                password: password
            };

            localStorage.setItem("agriGoUser", JSON.stringify(user));

            message.textContent = "Account Created Successfully! 🌱";

            signupForm.reset();

            setTimeout(function () {
                window.location.href = "login.html";
            }, 1000);

        });

    }


    // =================================
    // 3. LOGIN
    // =================================

    const loginForm = document.getElementById("loginForm");

    if (loginForm) {

        loginForm.addEventListener("submit", function (event) {

            event.preventDefault();

            const email = document.getElementById("loginEmail").value.trim().toLowerCase();
            const password = document.getElementById("loginPassword").value;

            const message = document.getElementById("loginMessage");

            const savedData = localStorage.getItem("agriGoUser");

            if (!savedData) {
                message.textContent = "Please Sign Up First!";
                return;
            }

            const user = JSON.parse(savedData);

            if (email === user.email && password === user.password) {

                message.textContent = "Login Successful! 🌱";

                setTimeout(function () {
                    window.location.href = "index.html";
                }, 1000);

            } else {

                message.textContent = "Incorrect Email or Password!";

            }

        });

    }


    // =================================
    // 4. WEATHER INFORMATION
    // =================================

    const weatherBtn = document.getElementById("weatherBtn");

    if (weatherBtn) {

        weatherBtn.addEventListener("click", async function () {

            const city = document.getElementById("cityInput").value.trim();

            const result = document.getElementById("weatherResult");

            if (city === "") {
                result.textContent = "Please enter your village or city!";
                return;
            }

            result.textContent = "Loading weather information... 🌦️";

            try {

                // Find location
                const geoUrl =
                    `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(city)}&count=1&language=en&format=json`;

                const geoResponse = await fetch(geoUrl);

                if (!geoResponse.ok) {
                    throw new Error("Location search failed");
                }

                const geoData = await geoResponse.json();

                if (!geoData.results || geoData.results.length === 0) {
                    result.textContent = "Location not found! Try another city.";
                    return;
                }

                const place = geoData.results[0];

                const latitude = place.latitude;
                const longitude = place.longitude;

                // Get current weather
                const weatherUrl =
                    `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current=temperature_2m,relative_humidity_2m,apparent_temperature,weather_code,wind_speed_10m&timezone=auto`;

                const weatherResponse = await fetch(weatherUrl);

                if (!weatherResponse.ok) {
                    throw new Error("Weather data unavailable");
                }

                const weatherData = await weatherResponse.json();

                const current = weatherData.current;

                // Weather conditions
                const weatherConditions = {
                    0: "Clear Sky ☀️",
                    1: "Mainly Clear 🌤️",
                    2: "Partly Cloudy ⛅",
                    3: "Cloudy ☁️",
                    45: "Foggy 🌫️",
                    48: "Foggy 🌫️",
                    51: "Light Drizzle 🌦️",
                    53: "Drizzle 🌦️",
                    55: "Heavy Drizzle 🌧️",
                    61: "Light Rain 🌧️",
                    63: "Moderate Rain 🌧️",
                    65: "Heavy Rain 🌧️",
                    71: "Light Snow ❄️",
                    73: "Snowfall ❄️",
                    75: "Heavy Snow ❄️",
                    80: "Rain Showers 🌦️",
                    81: "Moderate Rain Showers 🌧️",
                    82: "Heavy Rain Showers 🌧️",
                    95: "Thunderstorm ⛈️",
                    96: "Thunderstorm with Hail ⛈️",
                    99: "Heavy Thunderstorm ⛈️"
                };

                const condition =
                    weatherConditions[current.weather_code] || "Weather information available";

                // Display weather
                result.innerHTML = `
                    <h3>🌍 Weather in ${place.name}</h3>

                    <p>🌡️ Temperature: ${current.temperature_2m} °C</p>

                    <p>🤗 Feels Like: ${current.apparent_temperature} °C</p>

                    <p>💧 Humidity: ${current.relative_humidity_2m}%</p>

                    <p>💨 Wind Speed: ${current.wind_speed_10m} km/h</p>

                    <p>🌤️ Condition: ${condition}</p>

                    <p>📍 Location: ${place.name}, ${place.country}</p>
                `;

            } catch (error) {

                console.error("Weather Error:", error);

                result.textContent =
                    "Unable to get weather. Please check your internet connection and try again.";

            }

        });

    }

});
