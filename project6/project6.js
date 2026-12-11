let city = document.getElementById("city");
let search = document.getElementById("search");
let weather = document.getElementById("weather");

search.addEventListener("click", async function() {

    let cityName = city.value;

    if (cityName === "") {
        weather.textContent = "Please enter a city name";
        return;
    }

    try {

        // Step 1: Find the city coordinates
        let geoResponse = await fetch(
            `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(cityName)}&count=1`
        );

        let geoData = await geoResponse.json();

        if (!geoData.results) {
            weather.textContent = "City not found";
            return;
        }

        let latitude = geoData.results[0].latitude;
        let longitude = geoData.results[0].longitude;

        // Step 2: Get weather using coordinates
        let response = await fetch(
            `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current=temperature_2m,relative_humidity_2m,wind_speed_10m`
        );

        let data = await response.json();

        // Step 3: Display weather
        weather.innerHTML = `
            <h2>${cityName}</h2>
            <p>Temperature: ${data.current.temperature_2m} °C</p>
            <p>Humidity: ${data.current.relative_humidity_2m}%</p>
            <p>Wind Speed: ${data.current.wind_speed_10m} km/h</p>
        `;

    } catch (error) {

        weather.textContent = "Something went wrong. Please try again.";

        console.log(error);

    }

});