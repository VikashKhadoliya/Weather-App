const apiKey = "f2117f2312cd941bb476581078269a89";
const apiUrl = "https://api.openweathermap.org/data/2.5/weather?units=metric&q=";

const searchBox = document.querySelector(".search input");
const searchBtn = document.querySelector(".search button");
const weatherIcon = document.querySelector(".weather-icon");
const weatherBlock = document.querySelector(".weather");
const errorBlock = document.querySelector(".error");
const loadingBlock = document.querySelector(".loading");

async function checkWeather(city) {
    if (!city) return;

    // Show loading, hide others
    loadingBlock.style.display = "block";
    weatherBlock.style.display = "none";
    errorBlock.style.display = "none";

    try {
        const response = await fetch(apiUrl + city + `&appid=${apiKey}`);

        if (response.status == 404) {
            errorBlock.style.display = "block";
            errorBlock.querySelector("p").innerText = "City not found";
            loadingBlock.style.display = "none";
        } else if (response.status == 401) {
            errorBlock.style.display = "block";
            errorBlock.innerHTML = "<p>Invalid API Key / Not Active.</p><p style='font-size:12px; margin-top:5px;'>If you just signed up, wait 10-15 mins for activation.</p>";
            loadingBlock.style.display = "none";
        } else {
            const data = await response.json();

            document.querySelector(".city").innerHTML = data.name;
            document.querySelector(".temp").innerHTML = Math.round(data.main.temp) + "°C";
            document.querySelector(".humidity").innerHTML = data.main.humidity + "%";
            document.querySelector(".wind").innerHTML = data.wind.speed + " km/h";
            document.querySelector(".description").innerText = data.weather[0].description;

            // Updated Icon Logic
            // Using OpenWeatherMap icon URLs is easiest, but let's try to map to local assets if we had them or simple logic
            // Since we don't have local assets, we use the URL from API mostly, or conditional logic for illustrative purposes
            // if we wanted to use custom images. For now, let's use the code to Map to standard 'Clouds', 'Clear', etc.

            const weatherCondition = data.weather[0].main;

            // Map common conditions to an icon (using the OWM icons directly in the src is reliable, but let's match the prompt's implied simple "images/rain.png" style by using online icons that match)
            // Or just use the one from api:
            const iconCode = data.weather[0].icon;
            weatherIcon.src = `https://openweathermap.org/img/wn/${iconCode}@4x.png`;

            weatherBlock.style.display = "block";
            loadingBlock.style.display = "none";
        }
    } catch (error) {
        console.error("Error fetching weather data:", error);
        errorBlock.style.display = "block";
        errorBlock.querySelector("p").innerText = "Network Error";
        loadingBlock.style.display = "none";
    }
}

searchBtn.addEventListener("click", () => {
    checkWeather(searchBox.value);
});

searchBox.addEventListener("keypress", (event) => {
    if (event.key === "Enter") {
        checkWeather(searchBox.value);
    }
});
