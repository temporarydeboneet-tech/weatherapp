const API_KEY = "YOUR_API_KEY";

async function getWeather() {

    const city = document.getElementById("cityInput").value;

    if(city === ""){
        alert("Please enter a city name");
        return;
    }

    const url =
    `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}&units=metric`;

    try {

        const response = await fetch(url);
        const data = await response.json();

        if(data.cod !== 200){
            alert("City not found");
            return;
        }

        document.getElementById("city").innerText =
            data.name;

        document.getElementById("temp").innerText =
            Math.round(data.main.temp) + "°C";

        document.getElementById("description").innerText =
            data.weather[0].description;

        document.getElementById("humidity").innerText =
            data.main.humidity + "%";

        document.getElementById("wind").innerText =
            data.wind.speed + " km/h";

        document.getElementById("feels").innerText =
            Math.round(data.main.feels_like) + "°C";

        const weatherMain = data.weather[0].main;

        let icon = "☀️";

        if(weatherMain === "Clouds")
            icon = "☁️";

        else if(weatherMain === "Rain")
            icon = "🌧️";

        else if(weatherMain === "Thunderstorm")
            icon = "⛈️";

        else if(weatherMain === "Snow")
            icon = "❄️";

        else if(weatherMain === "Mist")
            icon = "🌫️";

        document.getElementById("icon").innerText = icon;

    } catch(error) {
        console.log(error);
        alert("Error fetching weather data");
    }
}