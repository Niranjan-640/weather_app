// Replace the value below with your OpenWeatherMap API key.
// Get one at https://openweathermap.org/ (free tier available).
const API_KEY = 'YOUR_API_KEY_HERE';
const searchForm = document.getElementById('searchForm');
const cityInput = document.getElementById('cityInput');
const feedback = document.getElementById('feedback');
const weatherResult = document.getElementById('weatherResult');
const cityNameEl = document.getElementById('cityName');
const descriptionEl = document.getElementById('description');
const temperatureEl = document.getElementById('temperature');
const detailsEl = document.getElementById('details');
const weatherIcon = document.getElementById('weatherIcon');

searchForm.addEventListener('submit', async (e) => {
  e.preventDefault();
  const city = cityInput.value.trim();
  if (!city) {
    showFeedback('Please enter a city name.');
    return;
  }
  await fetchWeather(city);
});

async function fetchWeather(city) {
  showFeedback('Fetching weather...');
  hideResult();

  if (!API_KEY || API_KEY === 'YOUR_API_KEY_HERE') {
    showFeedback('Please set your OpenWeatherMap API key in script.js');
    return;
  }

  const endpoint = `https://api.openweathermap.org/data/2.5/weather?q=${encodeURIComponent(city)}&units=metric&appid=${API_KEY}`;

  try {
    const res = await fetch(endpoint);
    if (!res.ok) {
      if (res.status === 404) {
        showFeedback('Location not found. Please check the spelling.');
        return;
      }
      showFeedback('Error fetching weather. Please try again later.');
      return;
    }

    const data = await res.json();
    renderWeather(data);
    showFeedback('');
  } catch (err) {
    console.error(err);
    showFeedback('Network error. Please check your connection.');
  }
}

function renderWeather(data) {
  const name = `${data.name}, ${data.sys && data.sys.country ? data.sys.country : ''}`.trim();
  const desc = data.weather && data.weather[0] ? capitalize(data.weather[0].description) : '—';
  const temp = data.main && typeof data.main.temp === 'number' ? `${Math.round(data.main.temp)}°C` : '—';
  const humidity = data.main && data.main.humidity ? `${data.main.humidity}% humidity` : '';
  const wind = data.wind && data.wind.speed ? `Wind ${data.wind.speed} m/s` : '';
  const details = [humidity, wind].filter(Boolean).join(' • ');

  cityNameEl.textContent = name || '—';
  descriptionEl.textContent = desc;
  temperatureEl.textContent = temp;
  detailsEl.textContent = details || '—';

  if (data.weather && data.weather[0] && data.weather[0].icon) {
    const iconCode = data.weather[0].icon;
    weatherIcon.src = `https://openweathermap.org/img/wn/${iconCode}@2x.png`;
    weatherIcon.alt = desc;
  } else {
    weatherIcon.src = '';
    weatherIcon.alt = '';
  }

  showResult();
}

function showFeedback(msg) {
  feedback.textContent = msg;
}

function hideResult() {
  weatherResult.classList.add('hidden');
}

function showResult() {
  weatherResult.classList.remove('hidden');
}

function capitalize(s) {
  if (!s) return s;
  return s.split(' ').map(w => w[0].toUpperCase() + w.slice(1)).join(' ');
}

// Optional: allow pressing Enter inside the input to submit (already handled by form)
