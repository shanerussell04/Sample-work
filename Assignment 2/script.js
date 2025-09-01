document.addEventListener("DOMContentLoaded", function () {
    // Elements
    const cityInput = document.getElementById("city-input"); // Input field for city name
    const searchButton = document.getElementById("search-button"); // Button to trigger search
    const tempElement = document.getElementById("temperature-data"); // Element to display temperature
    const humidityElement = document.getElementById("humidity-data"); // Element to display humidity
    const uvElement = document.getElementById("uv-data"); // Element to display UV index
    const windElement = document.getElementById("wind-data"); // Element to display wind speed
    const toggleButton = document.getElementById("toggle-temp"); // Button to toggle temperature units

    // Search functionality - When the button is clicked, store the city name and redirect
    if (searchButton) {
        searchButton.addEventListener("click", function () {
            const cityName = cityInput.value.trim(); // Get the trimmed value from the input
            if (cityName) {
                localStorage.setItem("selectedCity", cityName); // Store the city name in local storage
                window.location.href = "HTML-Files/temperature.html"; // Redirect to the temperature page
            }
        });
    }

    // Fetch and display weather data from the weather.json file
    fetchWeatherData(); 

    function fetchWeatherData() {
        fetch("../weather.json") // Load the weather data from a local JSON file
            .then(response => response.json()) // Parse the JSON response
            .then(data => {
                const selectedCity = localStorage.getItem("selectedCity"); // Get the selected city from local storage
                if (!selectedCity) return; // If no city is selected, exit

                // Find the weather data for the selected city
                const cityWeather = data.cities.find(city => city.name.toLowerCase() === selectedCity.toLowerCase());
                if (!cityWeather) {
                    alert("City not found!"); // Alert if city is not found in the data
                    return;
                }

                // Update the weather data in the UI with the city's weather
                updateWeatherUI(cityWeather);
            })
            .catch(error => console.error("Error loading weather data:", error)); // Log any errors if data fetch fails
    }

    function updateWeatherUI(cityWeather) {
        // Update Temperature
        if (tempElement) {
            tempElement.textContent = cityWeather.temperature + "°C"; // Set the temperature value
            tempElement.dataset.celsius = cityWeather.temperature; // Store the Celsius value for toggling
            tempElement.dataset.unit = "C"; // Track the current temperature unit (Celsius)
        }

        // Update Humidity
        if (humidityElement) {
            humidityElement.textContent = cityWeather.humidity + "%"; // Set the humidity value
        }

        // Update UV Index
        const uvElement = document.getElementById("uv-index-data");  // ID for UV element
        if (uvElement) {
            uvElement.textContent = cityWeather.uvIndex; // Set the UV index value
        }

        // Update Wind Speed
        const windElement = document.getElementById("wind-speed-data");  // ID for wind speed element
        if (windElement) {
            windElement.textContent = cityWeather.windSpeed + " km/h"; // Set the wind speed value
        }
    }

    // Temperature Toggle Functionality - Convert between Celsius and Fahrenheit
    if (toggleButton && tempElement) {
        toggleButton.addEventListener("click", function () {
            let currentTemp = parseFloat(tempElement.textContent); // Get the current temperature as a float
            if (isNaN(currentTemp)) return; // If the current value is not a number, return

            let isCelsius = tempElement.getAttribute("data-unit") === "C"; // Check if the current unit is Celsius

            if (isCelsius) {
                // Convert to Fahrenheit
                let fahrenheit = ((currentTemp * 9) / 5 + 32).toFixed(1); // Convert to Fahrenheit
                tempElement.textContent = fahrenheit; // Update the temperature with Fahrenheit value
                tempElement.setAttribute("data-unit", "F"); // Update the unit to Fahrenheit
                toggleButton.textContent = "Change to °C"; // Update the toggle button text
                tempElement.innerHTML += " °F"; // Append °F after the temperature
            } else {
                // Convert back to Celsius
                tempElement.textContent = tempElement.getAttribute("data-celsius"); // Use the stored Celsius value
                tempElement.setAttribute("data-unit", "C"); // Set the unit back to Celsius
                toggleButton.textContent = "Change to °F"; // Update the toggle button text
                tempElement.innerHTML += " °C"; // Append °C after the temperature
            }
        });
    }
});
