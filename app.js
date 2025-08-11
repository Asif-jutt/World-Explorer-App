async function searchCountry() {
    const inp = document.querySelector("#countryInput");
    const usercard = document.querySelector("#results");

    const country = inp.value.trim();
    inp.value=''
    if (!country) {
        usercard.innerHTML = "<p class='error'>⚠ Please enter a country name.</p>";
        return;
    }

    try {
        const countryRes = await fetch(`https://restcountries.com/v3.1/name/${country}`);
        const countryData = await countryRes.json();

        if (!countryData || countryData.status === 404) {
            usercard.innerHTML = "<p class='error'>❌ Country not found.</p>";
            return;
        }

        const info = countryData[0];
        const capital = info.capital[0];
        const lat = info.capitalInfo.latlng[0];
        const lon = info.capitalInfo.latlng[1];

        const weatherRes = await fetch(
            `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current_weather=true&timezone=auto&daily=sunrise,sunset`
        );
        const weatherData = await weatherRes.json();

        const weather = weatherData.current_weather;
        const daily = weatherData.daily;

        const icons = {
            0: "☀️ Clear sky",
            1: "🌤 Mostly clear",
            2: "⛅ Partly cloudy",
            3: "☁️ Overcast",
            45: "🌫 Foggy",
            48: "🌫 Rime fog",
            51: "🌦 Light drizzle",
            61: "🌧 Light rain",
            71: "❄ Light snow",
            80: "🌦 Rain showers",
            95: "⛈ Thunderstorm"
        };
        const desc = icons[weather.weathercode] || "🌍 Weather info unavailable";

        usercard.innerHTML = `
            <div class="country-card">
                <h2>${info.name.common}</h2>
                <img src="${info.flags.svg}" alt="Flag of ${info.name.common}" class="flag">
                <div class="stats">
                    <p><strong>Capital:</strong> ${capital}</p>
                    <p><strong>Region:</strong> ${info.region}</p>
                    <p><strong>Population:</strong> ${info.population.toLocaleString()}</p>
                </div>
                <div class="weather">
                    <h3>☀ Current Weather in ${capital}</h3>
                    <p><strong>Condition:</strong> ${desc}</p>
                    <p><strong>Temperature:</strong> ${weather.temperature}°C</p>
                    <p><strong>Wind Speed:</strong> ${weather.windspeed} km/h</p>
                    <p><strong>Sunrise:</strong> ${daily.sunrise[0]}</p>
                    <p><strong>Sunset:</strong> ${daily.sunset[0]}</p>
                </div>
            </div>
        `;
    } catch (err) {
        console.error(err);
        usercard.innerHTML = "<p class='error'>⚠ Something went wrong. Please try again later.</p>";
    }
}
