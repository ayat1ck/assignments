# City Explorer Dashboard 

## Project Description
City Explorer Dashboard — это полнофункциональное веб-приложение (Full-Stack), которое предоставляет пользователям актуальную информацию о городах. Приложение интегрирует данные из нескольких внешних API для отображения текущей погоды, свежих новостей и актуальных курсов валют, а также включает интерактивную карту.

## Features
- **Real-time Weather:** Получение данных через OpenWeather API (температура, влажность, описание условий).
- **Interactive Mapping:** Визуализация местоположения города на карте с помощью Leaflet.js на основе координат (широта и долгота), полученных от погодного API.
- **Latest News:** Отображение последних новостей, связанных с выбранным городом, через NewsAPI.
- **Currency Exchange:** Отображение текущего курса доллара США (USD) к тенге (KZT) и евро (EUR) через ExchangeRate-API.
- **Security:** Все API-ключи защищены на стороне сервера с использованием переменных окружения (.env).
- **Error Handling:** Обработка ошибок для несуществующих городов (404) и проблем с API-ключами (401).

## Technologies Used
- **Backend:** Node.js, Express.js.
- **Frontend:** HTML5, CSS3 (Flexbox/Grid), JavaScript (Vanilla).
- **APIs:** OpenWeather API, NewsAPI, ExchangeRate-API.
- **Maps:** Leaflet.js (OpenStreetMap).
- **Libraries:** Axios (для HTTP-запросов), Dotenv (для работы с переменными окружения).

## Installation and Setup
1. **Clone the repository:**
   ```bash
   git clone <your-repository-link>
   cd back2