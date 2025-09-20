const apikey = '0fa8f2be87c867253f567e97f5592dba'; // tumhari API key

async function getWeather() {
    let input = document.getElementById('cityInput').value.trim();
    let resultDiv = document.getElementById("result");

    if (!input) {
        alert('Please enter a city name');
        return;
    }

    try {
        let response = await fetch(
            `https://api.openweathermap.org/data/2.5/weather?q=${input}&appid=${apikey}&units=metric`
        );
        let data = await response.json();

        if (data.cod != 200) {
            resultDiv.innerHTML = `<p class="error">❌ ${data.message}</p>`;
        } else {
            resultDiv.innerHTML = `
                <h2>${data.name}, ${data.sys.country}</h2>
                <h3>🌡 Temperature: ${data.main.temp} &#176;C</h3>
                <h3>⛅ Weather: ${data.weather[0].main}</h3>
                <h3>💧 Humidity: ${data.main.humidity}%</h3>
                <h3>🌬 Wind Speed: ${data.wind.speed} m/s</h3>
            `;
        }
    } catch (error) {
        resultDiv.innerHTML = `<p class="error">⚠ Something went wrong</p>`;
    }
}
