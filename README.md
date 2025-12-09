# Weather App (Unified Mentor)

Project: Simple Weather App

- Technologies: HTML, CSS, JavaScript
- Difficulty: Hard (project brief assigned by Unified Mentor)

Description
-----------
This small web app lets users enter a city name and fetches the current weather using the OpenWeatherMap API. The app shows temperature (Celsius), a short weather description, an icon, humidity, and wind information.

Files
-----
- `index.html` — Main page and UI
- `styles.css` — Styling and responsive layout
- `script.js` — JavaScript that fetches weather data and updates the UI

Getting an API key
------------------
1. Create a free account at https://openweathermap.org/ and get an API key.
2. Open `script.js` and replace the placeholder `YOUR_API_KEY_HERE` with your API key.

Run locally
-----------
1. Ensure `index.html`, `styles.css`, and `script.js` are in the same folder.
2. Open `index.html` in your browser (double-click or use a local dev server).

Notes & Error Handling
----------------------
- The app displays friendly messages when the location is not found, when the API key is missing, and on network errors.
- The temperature is displayed in Celsius using the `units=metric` parameter.

Optional Enhancements
---------------------
- Add a forecast for the next days using the One Call API.
- Add a toggle to switch between Celsius and Fahrenheit.
- Store recent searches in `localStorage`.

Contact
-------
For course submission questions, include this project and contact: info@unifiedmentor.com • https://unifiedmentor.com
