let map;

async function getAllData() {
    const city = document.getElementById('cityInput').value;
    if (!city) return alert("Enter city!");

    // 1. Fetch Weather
    const wRes = await fetch(`/api/weather?city=${city}`);
    const wData = await wRes.json();

    if (wRes.ok) {
        document.getElementById('weatherContent').innerHTML = `
            <p><strong>City:</strong> ${wData.name}</p>
            <p><strong>Temp:</strong> ${wData.main.temp}°C</p>
            <p><strong>Humidity:</strong> ${wData.main.humidity}%</p>
            <p><strong>Wind:</strong> ${wData.wind.speed} m/s</p>
        `;
        updateMap(wData.coord.lat, wData.coord.lon);
    }

    // 2. Fetch News
    const nRes = await fetch(`/api/news?city=${city}`);
    const nData = await nRes.json();
    let newsHtml = '';
    nData.articles.forEach(a => {
        newsHtml += `<div class="news-item"><h4>${a.title}</h4><p>${a.description || ''}</p></div>`;
    });
    document.getElementById('newsContent').innerHTML = newsHtml;

    // 3. Fetch Currency (Initial load)
    fetchCurrency();
}

async function fetchCurrency() {
    const cRes = await fetch('/api/currency');
    const cData = await cRes.json();
    document.getElementById('currencyContent').innerHTML = `
        <p>1 USD = ${cData.conversion_rates.KZT} KZT</p>
        <p>1 USD = ${cData.conversion_rates.EUR} EUR</p>
        <p>1 USD = ${cData.conversion_rates.GBP} GBP</p>
    `;
}

function updateMap(lat, lon) {
    if (map) map.remove();
    map = L.map('map').setView([lat, lon], 12);
    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png').addTo(map);
    L.marker([lat, lon]).addTo(map);
}

// Initial currency load
fetchCurrency();