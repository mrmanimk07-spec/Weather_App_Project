async function getWeather() {

    const city = document.getElementById("city").value;

    const apiKey = "3c4fd7d96167c8e035d8c4155912365e";

    const url =
    `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`;

    try {

        const response = await fetch(url);

        const data = await response.json();

        if (data.cod == "404") {
            document.getElementById("weatherResult").innerHTML =
            "City not found";
            return;
        }

        const weather = `
            <h2>${data.name}</h2>
            <p>Temperature: ${data.main.temp} °C</p>
            <p>Humidity: ${data.main.humidity}%</p>
            <p>Weather: ${data.weather[0].description}</p>
            <p>Wind Speed: ${data.wind.speed} km/h</p>
        `;

        document.getElementById("weatherResult").innerHTML = weather;

    } catch(error) {

        document.getElementById("weatherResult").innerHTML =
        "Error fetching weather data";

    }
}
const icon =
`https://openweathermap.org/img/wn/${data.weather[0].icon}@2x.png`;

const weather = `
    <h2>${data.name}</h2>
    <img src="${icon}">
    <p>Temperature: ${data.main.temp} °C</p>
    <p>Humidity: ${data.main.humidity}%</p>
    <p>Weather: ${data.weather[0].description}</p>
`;
document.getElementById("city")
.addEventListener("keypress", function(event) {

    if(event.key === "Enter") {
        getWeather();
    }

});
document.getElementById("weatherResult").innerHTML ="Loading...";
