require('dotenv').config();
const express = require('express');
const axios = require('axios');
const path = require('path');

const app = express();
const PORT = 3000;

app.use(express.static('public'));

// 1. Weather API Endpoint
app.get('/api/weather', async (req, res) => {
    try {
        const city = req.query.city;
        const apiKey = process.env.WEATHER_API_KEY;
        
        // Логируем для проверки (увидишь в терминале)
        console.log(`Fetching weather for: ${city} with key: ${apiKey ? 'Key exists' : 'Key MISSING'}`);

        const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`;
        const response = await axios.get(url);
        
        res.json(response.data);
    } catch (error) {
        // Если OpenWeather вернет ошибку, мы увидим её детали в терминале
        console.error("Weather API Error:", error.response ? error.response.data : error.message);
        res.status(error.response ? error.response.status : 500).json({ 
            message: "Weather data error", 
            details: error.response ? error.response.data.message : error.message 
        });
    }
});

// 2. Extra API #1: News
app.get('/api/news', async (req, res) => {
    try {
        const city = req.query.city;
        const key = process.env.NEWS_API_KEY;
        const url = `https://newsapi.org/v2/everything?q=${city}&apiKey=${key}&pageSize=3`;
        const response = await axios.get(url);
        res.json(response.data);
    } catch (error) {
        res.status(500).json({ message: "News error" });
    }
});

// 3. Extra API #2: Currency (Exchange Rate)
app.get('/api/currency', async (req, res) => {
    try {
        const key = process.env.CURRENCY_API_KEY;
        const url = `https://v6.exchangerate-api.com/v6/${key}/latest/USD`;
        const response = await axios.get(url);
        res.json(response.data);
    } catch (error) {
        res.status(500).json({ message: "Currency error" });
    }
});

app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});