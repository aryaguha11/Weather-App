const apiKey = "8cc79968db15817fed40b47c73251ab9";

const cityInput = document.getElementById("cityInput");
const loading = document.getElementById("loading");
const errorMessage = document.getElementById("errorMessage");

const cardLabel = document.getElementById("cardLabel");
const cityName = document.getElementById("cityName");
const temperature = document.getElementById("temperature");
const condition = document.getElementById("condition");
const humidity = document.getElementById("humidity");
const windSpeed = document.getElementById("windSpeed");
const feelsLike = document.getElementById("feelsLike");
const pressure = document.getElementById("pressure");

const emptyVisual = document.getElementById("emptyVisual");
const weatherIcon = document.getElementById("weatherIcon");

async function getWeather() {
  const city = cityInput.value.trim();

  hideMessages();

  if (city === "") {
    showError("Please enter a city name.");
    return;
  }

  const apiUrl = `https://api.openweathermap.org/data/2.5/weather?q=${encodeURIComponent(
    city
  )}&appid=${apiKey}&units=metric`;

  try {
    loading.style.display = "block";

    const response = await fetch(apiUrl);
    const data = await response.json();

    loading.style.display = "none";

    if (response.status === 401) {
      throw new Error("Invalid API key. Please use a valid OpenWeatherMap API key.");
    }

    if (response.status === 404) {
      throw new Error("City not found. Please try again.");
    }

    if (!response.ok) {
      throw new Error(data.message || "Something went wrong.");
    }

    updateWeatherCard(data);

  } catch (error) {
    loading.style.display = "none";
    showError(error.message);
  }
}

function updateWeatherCard(data) {
  cardLabel.textContent = "Current Weather";
  cityName.textContent = `${data.name}, ${data.sys.country}`;
  temperature.textContent = `${Math.round(data.main.temp)}°C`;
  condition.textContent = data.weather[0].description;

  humidity.textContent = `${data.main.humidity}%`;
  windSpeed.textContent = `${data.wind.speed} m/s`;
  feelsLike.textContent = `${Math.round(data.main.feels_like)}°C`;
  pressure.textContent = `${data.main.pressure} hPa`;

  emptyVisual.style.display = "none";
  weatherIcon.style.display = "block";

  weatherIcon.src = `https://openweathermap.org/img/wn/${data.weather[0].icon}@4x.png`;
}

function showError(message) {
  errorMessage.textContent = message;
  errorMessage.style.display = "block";
}

function hideMessages() {
  errorMessage.style.display = "none";
  loading.style.display = "none";
}

cityInput.addEventListener("keydown", function (event) {
  if (event.key === "Enter") {
    getWeather();
  }
});