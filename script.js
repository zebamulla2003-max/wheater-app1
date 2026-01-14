function getWeather() {

    var city = document.getElementById("city").value;
    var apiKey = "9636049b90aaf52f4180e1c0a79b8ed8";

    var url = "https://api.openweathermap.org/data/2.5/weather?q="
              + city + "&appid=" + apiKey + "&units=metric";

    fetch(url)
    .then(function(response) {
        return response.json();
    })
    .then(function(data) {

        document.getElementById("temp").innerHTML =
            "Temperature: " + data.main.temp + " °C";

        document.getElementById("condition").innerHTML =
            "Weather: " + data.weather[0].description;

        document.getElementById("humidity").innerHTML =
            "Humidity: " + data.main.humidity + "%";

        document.getElementById("wind").innerHTML =
            "Wind Speed: " + data.wind.speed + " m/s";
    })
    .catch(function() {
        alert("City not found!");
    });
}
