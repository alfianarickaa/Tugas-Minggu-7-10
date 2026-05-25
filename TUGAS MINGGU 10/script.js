// ========== DATA KOTA ==========
const cities = [
    { name: "Surabaya", lat: -7.25, lon: 112.75 },
    { name: "Jakarta", lat: -6.21, lon: 106.85 },
    { name: "Bandung", lat: -6.92, lon: 107.61 },
    { name: "Yogyakarta", lat: -7.80, lon: 110.36 },
    { name: "Semarang", lat: -7.00, lon: 110.42 },
    { name: "Denpasar", lat: -8.65, lon: 115.22 },
    { name: "Makassar", lat: -5.15, lon: 119.43 },
    { name: "Medan", lat: 3.59, lon: 98.67 },
    { name: "Palembang", lat: -2.98, lon: 104.76 },
    { name: "Malang", lat: -7.98, lon: 112.63 }
];

// ========== ELEMEN DOM ==========
const loading = document.getElementById('loading');
const errorCard = document.getElementById('error');
const weatherResult = document.getElementById('weatherResult');
const emptyState = document.getElementById('emptyState');
const cityGrid = document.getElementById('cityGrid');

// ========== FUNGSI ==========
function closeError() {
    errorCard.classList.add('hidden');
    emptyState.classList.remove('hidden');
}

function showLoading() {
    loading.classList.remove('hidden');
    errorCard.classList.add('hidden');
    weatherResult.classList.add('hidden');
    emptyState.classList.add('hidden');
}

function hideLoading() {
    loading.classList.add('hidden');
}

function showError(message) {
    loading.classList.add('hidden');
    weatherResult.classList.add('hidden');
    emptyState.classList.add('hidden');
    errorCard.classList.remove('hidden');
    document.getElementById('errorMessage').innerHTML = message;
}

function showWeather(data, cityName) {
    loading.classList.add('hidden');
    errorCard.classList.add('hidden');
    emptyState.classList.add('hidden');
    weatherResult.classList.remove('hidden');

    const weather = data.current_weather;
    const temperature = Math.round(weather.temperature);
    const windSpeed = weather.windspeed;
    const windDirection = weather.winddirection;

    // Terjemahkan kode cuaca
    let weatherDesc = '';
    let weatherIcon = '';
    const weatherCode = weather.weathercode;

    if (weatherCode === 0) {
        weatherDesc = 'Cerah';
        weatherIcon = '☀️';
    } else if (weatherCode === 1 || weatherCode === 2) {
        weatherDesc = 'Sebagian Berawan';
        weatherIcon = '⛅';
    } else if (weatherCode === 3) {
        weatherDesc = 'Berawan';
        weatherIcon = '☁️';
    } else if (weatherCode >= 45 && weatherCode <= 48) {
        weatherDesc = 'Berkabut';
        weatherIcon = '🌫️';
    } else if (weatherCode >= 51 && weatherCode <= 67) {
        weatherDesc = 'Hujan Gerimis';
        weatherIcon = '🌧️';
    } else if (weatherCode >= 71 && weatherCode <= 77) {
        weatherDesc = 'Salju';
        weatherIcon = '❄️';
    } else if (weatherCode >= 80 && weatherCode <= 99) {
        weatherDesc = 'Hujan';
        weatherIcon = '🌧️';
    } else {
        weatherDesc = 'Cuaca Lainnya';
        weatherIcon = '🌤️';
    }

    document.getElementById('cityName').innerHTML = `${weatherIcon} ${cityName}`;
    document.getElementById('temperature').innerHTML = `${temperature}<span style="font-size:24px;">°C</span>`;
    document.getElementById('description').innerHTML = weatherDesc;
    document.getElementById('windSpeed').innerHTML = `${windSpeed} km/jam`;
    document.getElementById('windDir').innerHTML = `${windDirection}°`;
    document.getElementById('humidity').innerHTML = '--%';
    document.getElementById('updatedTime').innerHTML = new Date().toLocaleTimeString('id-ID');
}

// ========== FETCH WEATHER ==========
async function fetchWeather(lat, lon, cityName) {
    showLoading();
    
    const url = `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current_weather=true&timezone=auto`;
    
    try {
        const response = await fetch(url);
        
        if (!response.ok) {
            throw new Error(`HTTP Error: ${response.status}`);
        }
        
        const data = await response.json();
        showWeather(data, cityName);
        
    } catch (error) {
        showError(`Gagal mengambil data cuaca untuk ${cityName}.<br>Error: ${error.message}`);
    }
}

// ========== GENERATE TOMBOL KOTA (Tanpa Emoji) ==========
function generateCityButtons() {
    cityGrid.innerHTML = '';
    
    cities.forEach(city => {
        const button = document.createElement('button');
        button.className = 'city-btn';
        button.textContent = city.name;  // ← Hanya teks nama kota, tanpa emoji
        button.addEventListener('click', () => {
            fetchWeather(city.lat, city.lon, city.name);
        });
        cityGrid.appendChild(button);
    });
}

// ========== INIT ==========
generateCityButtons();