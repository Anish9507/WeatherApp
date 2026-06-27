const apiKey = "2377c8e0538dc10d3a7fa1db20bbc6ca";
const apiUrl = "https://api.openweathermap.org/data/2.5/weather?units=metric&appid=" + apiKey;

const form = document.querySelector("form");
const input = document.getElementById("city");

const cityName = document.getElementById("cityName");
const temp = document.getElementById("temp");
const desc = document.getElementById("desc");
const icon = document.getElementById("icon");

const humidity = document.getElementById("humidity");
const wind = document.getElementById("wind");
const feelsLike = document.getElementById("feelsLike");
const country = document.getElementById("country");
const date = document.getElementById("date");

let recentSearches = JSON.parse(localStorage.getItem("recentCities")) || [];

form.addEventListener("submit", function (e) {
    e.preventDefault();

    const city = input.value.trim();

    if (!city) return;

    getWeather(city);

    input.value = "";
});

async function getWeather(city) {

    cityName.textContent = "Loading...";
    temp.textContent = "--°C";
    desc.textContent = "";

    try {

        const response = await fetch(`${apiUrl}&q=${city}`);

        const data = await response.json();

        if (data.cod != 200) {
            showError("City not found");
            return;
        }

        cityName.textContent = data.name;
        country.textContent = data.sys.country;

        temp.textContent = `${Math.round(data.main.temp)}°C`;

        feelsLike.textContent = `${Math.round(data.main.feels_like)}°C`;

        humidity.textContent = `${data.main.humidity}%`;

        wind.textContent = `${data.wind.speed} km/h`;

        desc.textContent = capitalize(data.weather[0].description);

        icon.src = `https://openweathermap.org/img/wn/${data.weather[0].icon}@4x.png`;

        const today = new Date();

        date.textContent = today.toLocaleDateString("en-US", {
            weekday: "long",
            day: "numeric",
            month: "long",
            year: "numeric"
        });

        saveRecent(city);

    }

    catch (error) {

        showError("Unable to fetch weather");

    }

}

function showError(message) {

    cityName.textContent = message;

    temp.textContent = "--°C";

    desc.textContent = "";

    icon.src = "";

    feelsLike.textContent = "--";

    humidity.textContent = "--";

    wind.textContent = "--";

    country.textContent = "--";

}

function capitalize(text) {

    return text
        .split(" ")
        .map(word => word.charAt(0).toUpperCase() + word.slice(1))
        .join(" ");

}

function saveRecent(city) {

    if (!recentSearches.includes(city)) {

        recentSearches.unshift(city);

        if (recentSearches.length > 5)
            recentSearches.pop();

        localStorage.setItem(
            "recentCities",
            JSON.stringify(recentSearches)
        );

    }

}

getWeather("Hyderabad");