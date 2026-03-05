// Weather App with Real-time API Data
// Using OpenWeatherMap API - Free tier

// API Configuration
const API_KEY = '4d8fb5b93d4af21d66a2948710284366';
const BASE_URL = 'https://api.openweathermap.org/data/2.5';

// Comprehensive list of cities, states, and countries for autocomplete
const cityList = [
    // United States Cities
    "New York", "Los Angeles", "Chicago", "Houston", "Phoenix", "Philadelphia",
    "San Antonio", "San Diego", "Dallas", "San Jose", "Austin", "Jacksonville",
    "San Francisco", "Indianapolis", "Columbus", "Charlotte", "Seattle", "Denver",
    "Boston", "Miami", "Atlanta", "Detroit", "Las Vegas", "Portland", "Baltimore",
    "Kansas City", "Colorado Springs", "Virginia Beach", "Oakland", "Minneapolis",
    "Tulsa", "Arlington", "New Orleans", "Wichita", "Cleveland", "Tampa",
    "Bakersfield", "Omaha", "Honolulu", "Riverside", "Corpus Christi", "Santa Ana",
    "St. Louis", "Pittsburgh", "Stockton", "Saint Paul", "Anchorage", "Cincinnati",
    "Henderson", "El Paso", "Greensboro", "Plano", "Newark", "Lincoln", "Toledo",
    "Orlando", "Chandler", "Laredo", "Buffalo", "St. Petersburg", "Gilbert",
    "Chesapeake", "Irving", "Garland", "North Las Vegas", "Scottsdale", "Boise",
    "Richmond", "Fremont", "Des Moines", "Modesto", "Fayetteville", "Shreveport",
    "Rochester", "Port St. Lucie", "Fontana", "Tempe", "Mobile",
    "Glendale", "Irvine", "Santa Clarita", "Eugene", "Cape Coral", "Salem",
    "Ontario", "Pomona", "Oceanside", "Huntsville", "Salinas", "Springfield",
    "Rockford", "Macon", "Knoxville", "Brownsville", "Fort Lauderdale", "Providence",
    "Chattanooga", "Newport News", "Santa Rosa", "Sioux Falls", "Vancouver",
    // US States
    "California", "Texas", "Florida", "Illinois", "Ohio", "Washington", "Arizona",
    "Colorado", "Nevada", "Massachusetts", "Michigan", "Georgia", "North Carolina",
    "Virginia", "New Jersey", "Pennsylvania", "Oregon", "Indiana", "Tennessee",
    "Missouri", "Wisconsin", "Maryland", "Minnesota", "South Carolina", "Alabama",
    "Louisiana", "Kentucky", "Oklahoma", "Connecticut", "Iowa", "Utah",
    "Mississippi", "Arkansas", "New Mexico", "Idaho", "West Virginia", "Hawaii",
    "Nebraska", "New Hampshire", "Maine", "Montana", "Rhode Island", "Delaware",
    "South Dakota", "North Dakota", "Alaska",
    // Europe
    "London", "Paris", "Berlin", "Madrid", "Rome", "Amsterdam", "Vienna",
    "Lisbon", "Athens", "Prague", "Dublin", "Stockholm", "Oslo", "Helsinki",
    "Copenhagen", "Zurich", "Brussels", "Warsaw", "Budapest", "Moscow",
    "Barcelona", "Milan", "Florence", "Venice", "Naples", "Munich", "Frankfurt",
    "Manchester", "Edinburgh", "Glasgow", "Liverpool", "Birmingham", "Leeds",
    "Lyon", "Marseille", "Nice", "Toulouse", "Bordeaux", "Valencia",
    "Seville", "Zaragoza", "Malaga", "Bilbao", "Kiev", "Saint Petersburg",
    "Bucharest", "Sofia", "Belgrade", "Zagreb", "Ljubljana", "Bratislava",
    "Reykjavik", "Tallinn", "Riga", "Vilnius", "Monaco", "Luxembourg",
    // Indian Cities
    "Mumbai", "Delhi", "Bangalore", "Hyderabad", "Chennai", "Kolkata",
    "Ahmedabad", "Pune", "Surat", "Jaipur", "Lucknow", "Kanpur",
    "Nagpur", "Indore", "Thane", "Bhopal", "Visakhapatnam", "Vadodara",
    "Ghaziabad", "Ludhiana", "Nashik", "Allahabad", "Ranchi", "Jammu",
    "Amritsar", "Jodhpur", "Raipur", "Kota", "Guwahati", "Chandigarh",
    "Dehradun", "Mysore", "Bhubaneswar", "Coimbatore", "Madurai", "Tiruchirappalli",
    "Salem", "Tiruppur", "Vijayawada", "Warangal", "Gwalior", "Cuttack",
    "Jamshedpur", "Dhanbad", "Bhilai", "Firozabad",
    // Indian States
    "Andhra Pradesh", "Arunachal Pradesh", "Assam", "Bihar", "Chhattisgarh",
    "Goa", "Gujarat", "Haryana", "Himachal Pradesh", "Jharkhand",
    "Karnataka", "Kerala", "Madhya Pradesh", "Maharashtra", "Manipur",
    "Meghalaya", "Mizoram", "Nagaland", "Odisha", "Punjab",
    "Rajasthan", "Sikkim", "Tamil Nadu", "Telangana", "Tripura",
    "Uttar Pradesh", "Uttarakhand", "West Bengal",
    "Delhi", "Jammu and Kashmir", "Puducherry", "Ladakh",
    // Rest of Asia
    "Tokyo", "Beijing", "Shanghai", "Hong Kong", "Singapore", "Seoul", "Bangkok",
    "Jakarta", "Kuala Lumpur", "Manila", "Ho Chi Minh City", "Hanoi", "Taipei",
    "Osaka", "Kyoto", "Dubai", "Abu Dhabi", "Doha", "Riyadh", "Jeddah",
    "Tel Aviv", "Istanbul", "Ankara", "Kathmandu", "Colombo", "Dhaka",
    "Karachi", "Lahore", "Islamabad", "Yangon", "Phnom Penh", "Vientiane",
    "Bandar Seri Begawan", "Malé", "Nicosia", "Baku", "Tbilisi", "Yerevan",
    // Australia & Oceania
    "Sydney", "Melbourne", "Brisbane", "Perth", "Adelaide", "Canberra",
    "Gold Coast", "Auckland", "Wellington", "Christchurch", "Hamilton",
    "Nadi", "Suva", "Port Moresby", "Noumea",
    // Africa
    "Cairo", "Johannesburg", "Cape Town", "Durban", "Nairobi", "Casablanca",
    "Marrakesh", "Lagos", "Accra", "Addis Ababa", "Tunis", "Algiers",
    "Khartoum", "Dar es Salaam", "Kampala", "Kigali", "Lusaka", "Harare",
    "Maputo", "Windhoek", "Gaborone", "Luanda", "Douala", "Dakar",
    // North America
    "Toronto", "Vancouver", "Montreal", "Calgary", "Ottawa", "Edmonton",
    "Quebec City", "Winnipeg", "Halifax", "Mexico City", "Guadalajara",
    "Cancun", "Monterrey", "Puerto Vallarta", "Tijuana", "Cabo San Lucas",
    // South America
    "São Paulo", "Rio de Janeiro", "Buenos Aires", "Santiago", "Lima",
    "Bogota", "Medellin", "Cartagena", "Caracas", "Quito", "Guayaquil",
    "Montevideo", "Asuncion", "La Paz", "Brasilia", "Salvador", "Recife",
    // Caribbean
    "Havana", "Kingston", "Santo Domingo", "Nassau", "San Juan", "Bridgetown",
    "Port of Spain", "Georgetown", "Roseau", "Castries"
];

// Weather condition to icon mapping
const getWeatherIconClass = (condition) => {
    const iconMap = {
        'clear': 'fas fa-sun sun-icon',
        'clouds': 'fas fa-cloud cloud-icon',
        'rain': 'fas fa-cloud-rain rain-icon',
        'snow': 'fas fa-snowflake snow-icon',
        'thunderstorm': 'fas fa-bolt thunder-icon',
        'drizzle': 'fas fa-cloud-showers-heavy rain-icon',
        'mist': 'fas fa-smog cloud-icon',
        'fog': 'fas fa-smog cloud-icon',
        'haze': 'fas fa-smog cloud-icon',
        'smoke': 'fas fa-smog cloud-icon',
        'dust': 'fas fa-wind cloud-icon',
        'sand': 'fas fa-wind cloud-icon',
        'ash': 'fas fa-smog cloud-icon',
        'squall': 'fas fa-wind cloud-icon',
        'tornado': 'fas fa-wind thunder-icon'
    };
    return iconMap[condition.toLowerCase()] || 'fas fa-sun sun-icon';
};

// Convert weather condition main to display text
const getConditionText = (main) => {
    const conditionMap = {
        'clear': 'Sunny', 'clouds': 'Cloudy', 'rain': 'Rainy', 'snow': 'Snowy',
        'thunderstorm': 'Thunder', 'drizzle': 'Drizzle', 'mist': 'Misty',
        'fog': 'Foggy', 'haze': 'Hazy', 'smoke': 'Smoky', 'dust': 'Dusty',
        'sand': 'Sandy', 'ash': 'Ash', 'squall': 'Squall', 'tornado': 'Tornado'
    };
    return conditionMap[main.toLowerCase()] || main;
};

// Convert Kelvin to Celsius
const kelvinToCelsius = (kelvin) => Math.round(kelvin - 273.15);

// Convert meters per second to km/h
const mpsToKmh = (mps) => Math.round(mps * 3.6);

// DOM Elements
const cityInput = document.getElementById('cityInput');
const searchBtn = document.getElementById('searchBtn');
const refreshBtn = document.getElementById('refreshBtn');
const darkModeToggle = document.getElementById('darkModeToggle');
const forecastContainer = document.getElementById('forecastContainer');
const weatherModal = document.getElementById('weatherModal');
const modalClose = document.getElementById('modalClose');

// State
let currentCity = "New York";
let isDarkMode = false;
let currentTimezoneOffset = 0;

// Initialize
document.addEventListener('DOMContentLoaded', () => {
    loadWeatherData(currentCity);
    updateDateTime();
    setupEventListeners();
    setupAutocomplete();
    // Update time every second
    setInterval(updateDateTime, 1000);
});

// Setup autocomplete
function setupAutocomplete() {
    const existingDatalist = document.getElementById('cities');
    if (existingDatalist) return;
    
    const datalist = document.createElement('datalist');
    datalist.id = 'cities';
    cityList.forEach(city => {
        const option = document.createElement('option');
        option.value = city;
        datalist.appendChild(option);
    });
    cityInput.setAttribute('list', 'cities');
    cityInput.parentNode.insertBefore(datalist, cityInput.nextSibling);
}

// Setup Event Listeners
function setupEventListeners() {
    searchBtn.addEventListener('click', handleSearch);
    cityInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') handleSearch();
    });
    refreshBtn.addEventListener('click', () => {
        loadWeatherData(currentCity);
        refreshBtn.querySelector('i').style.animation = 'none';
        refreshBtn.offsetHeight;
        refreshBtn.querySelector('i').style.animation = 'spin 1s linear';
    });
    darkModeToggle.addEventListener('click', toggleDarkMode);
    modalClose.addEventListener('click', closeModal);
    weatherModal.addEventListener('click', (e) => {
        if (e.target === weatherModal) closeModal();
    });
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') closeModal();
    });
}

// Handle Search
async function handleSearch() {
    const city = cityInput.value.trim();
    if (city) {
        currentCity = city;
        await loadWeatherData(city);
        cityInput.value = '';
    }
}

// Load Weather Data from OpenWeatherMap API
async function loadWeatherData(city) {
    try {
        document.getElementById('temperature').textContent = '...';
        
        const currentResponse = await fetch(
            `${BASE_URL}/weather?q=${encodeURIComponent(city)}&appid=${API_KEY}`
        );
        
        if (!currentResponse.ok) {
            throw new Error(currentResponse.status === 404 ? 'City not found' : 'Weather data unavailable');
        }
        
        const currentData = await currentResponse.json();
        
        // Store timezone offset for time display
        currentTimezoneOffset = currentData.timezone;
        
        const forecastResponse = await fetch(
            `${BASE_URL}/forecast?q=${encodeURIComponent(city)}&appid=${API_KEY}`
        );
        
        if (!forecastResponse.ok) throw new Error('Forecast data unavailable');
        
        const forecastData = await forecastResponse.json();
        
        // Get AQI data
        let aqiText = 'N/A';
        let aqiValue = 'N/A';
        try {
            const aqiResponse = await fetch(
                `${BASE_URL}/air_pollution?lat=${currentData.coord.lat}&lon=${currentData.coord.lon}&appid=${API_KEY}`
            );
            if (aqiResponse.ok) {
                const aqiData = await aqiResponse.json();
                if (aqiData.list && aqiData.list[0]) {
                    const aqi = aqiData.list[0].main.aqi;
                    aqiValue = aqi;
                    const aqiLabels = ['Good', 'Fair', 'Moderate', 'Poor', 'Very Poor', 'Severe'];
                    aqiText = aqiLabels[aqi - 1] || 'N/A';
                }
            }
        } catch (e) {
            console.log('AQI not available');
        }
        
        displayCurrentWeather(currentData, aqiText, aqiValue);
        displayForecast(forecastData);
        updateDateTime();
        
    } catch (error) {
        console.error('Error:', error);
        alert('Could not fetch weather data. Please check the city name.\n\nSupported: New York, London, Tokyo, Paris, Sydney, Dubai, Mumbai, Berlin, Toronto, Singapore, and many more!');
    }
}

// Display Current Weather
function displayCurrentWeather(data, aqiText = 'N/A', aqiValue = 'N/A') {
    const temp = kelvinToCelsius(data.main.temp);
    const feelsLike = kelvinToCelsius(data.main.feels_like);
    const humidity = data.main.humidity;
    const windSpeed = mpsToKmh(data.wind.speed);
    const condition = data.weather[0].main;
    const conditionText = getConditionText(condition);
    
    document.getElementById('cityName').textContent = data.name + ', ' + data.sys.country;
    document.getElementById('temperature').textContent = temp;
    document.getElementById('weatherCondition').textContent = conditionText;
    document.getElementById('humidity').textContent = humidity + '%';
    document.getElementById('windSpeed').textContent = windSpeed + ' km/h';
    document.getElementById('feelsLike').textContent = feelsLike + '°C';
    // Display AQI with both value and label
    document.getElementById('aqi').textContent = aqiValue !== 'N/A' ? aqiValue + ' - ' + aqiText : aqiText;
    
    const weatherIcon = document.getElementById('weatherIcon');
    weatherIcon.innerHTML = `<i class="${getWeatherIconClass(condition)}"></i>`;
    
    updateBackground(condition);
    
    document.getElementById('modalCity').textContent = data.name + ', ' + data.sys.country;
    document.getElementById('modalUV').textContent = 'N/A';
    document.getElementById('modalPrecip').textContent = data.rain?.['1h'] ? data.rain['1h'] + 'mm' : '0%';
    document.getElementById('modalVisibility').textContent = (data.visibility / 1000).toFixed(1) + ' km';
    document.getElementById('modalPressure').textContent = data.main.pressure + ' hPa';
}

// Display 5-Day Forecast
function displayForecast(data) {
    forecastContainer.innerHTML = '';
    
    const dailyForecasts = [];
    const seenDates = new Set();
    
    data.list.forEach(forecast => {
        const date = new Date(forecast.dt * 1000);
        const dateStr = date.toISOString().split('T')[0];
        
        if (!seenDates.has(dateStr) && date.getHours() >= 11 && date.getHours() <= 14) {
            seenDates.add(dateStr);
            dailyForecasts.push(forecast);
        }
    });
    
    const fiveDayForecast = dailyForecasts.slice(0, 5);
    
    if (fiveDayForecast.length < 5) {
        data.list.forEach(forecast => {
            if (fiveDayForecast.length >= 5) return;
            const date = new Date(forecast.dt * 1000);
            const dateStr = date.toISOString().split('T')[0];
            if (!seenDates.has(dateStr)) {
                seenDates.add(dateStr);
                fiveDayForecast.push(forecast);
            }
        });
    }
    
    fiveDayForecast.forEach((day, index) => {
        const date = new Date(day.dt * 1000);
        const dayName = date.toLocaleDateString('en-US', { weekday: 'long' });
        const tempMax = kelvinToCelsius(day.main.temp_max);
        const tempMin = kelvinToCelsius(day.main.temp_min);
        const condition = day.weather[0].main;
        const conditionText = getConditionText(condition);
        
        const card = document.createElement('div');
        card.className = 'forecast-card';
        card.style.animationDelay = `${0.4 + index * 0.1}s`;
        
        card.innerHTML = `
            <p class="forecast-date">${dayName}</p>
            <div class="forecast-icon">
                <i class="${getWeatherIconClass(condition)}"></i>
            </div>
            <div class="forecast-temp">
                <span class="temp-max">${tempMax}°</span>
                <span class="temp-min">${tempMin}°</span>
            </div>
            <p class="forecast-condition">${conditionText}</p>
        `;
        
        card.addEventListener('click', () => showModal(day, date));
        forecastContainer.appendChild(card);
    });
}

// Show Modal
function showModal(forecast, date) {
    const data = forecast;
    document.getElementById('modalCity').textContent = 
        `${date.toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' })}`;
    document.getElementById('modalUV').textContent = 'N/A';
    document.getElementById('modalPrecip').textContent = data.pop ? (data.pop * 100).toFixed(0) + '%' : 'N/A';
    document.getElementById('modalVisibility').textContent = data.visibility ? (data.visibility / 1000).toFixed(1) + ' km' : 'N/A';
    document.getElementById('modalPressure').textContent = data.main.pressure + ' hPa';
    weatherModal.classList.add('show');
}

// Close Modal
function closeModal() {
    weatherModal.classList.remove('show');
}

// Update Background
function updateBackground(condition) {
    const body = document.body;
    body.className = '';
    
    switch(condition.toLowerCase()) {
        case 'clear': body.classList.add('sunny'); break;
        case 'clouds': body.classList.add('cloudy'); break;
        case 'rain': case 'drizzle': body.classList.add('rainy'); break;
        case 'snow': body.classList.add('snowy'); break;
        case 'thunderstorm': body.classList.add('thunder'); break;
        default: body.classList.add('sunny');
    }
}

// Toggle Dark Mode
function toggleDarkMode() {
    isDarkMode = !isDarkMode;
    document.body.classList.toggle('dark-mode', isDarkMode);
    const icon = darkModeToggle.querySelector('i');
    icon.className = isDarkMode ? 'fas fa-sun' : 'fas fa-moon';
}

// Update Date and Time
function updateDateTime() {
    const now = new Date();
    
    // Adjust for timezone offset (convert seconds to milliseconds)
    if (currentTimezoneOffset !== 0) {
        const localTime = new Date(now.getTime() + (currentTimezoneOffset * 1000));
        updateTimeDisplay(localTime);
        updateDateDisplay(localTime);
    } else {
        updateTimeDisplay(now);
        updateDateDisplay(now);
    }
}

function updateTimeDisplay(date) {
    const timeElement = document.getElementById('currentTime');
    if (timeElement) {
        const hours = date.getUTCHours();
        const minutes = date.getUTCMinutes();
        const seconds = date.getUTCSeconds();
        const ampm = hours >= 12 ? 'PM' : 'AM';
        const displayHours = hours % 12 || 12;
        const displayMinutes = minutes.toString().padStart(2, '0');
        const displaySeconds = seconds.toString().padStart(2, '0');
        timeElement.textContent = `${displayHours}:${displayMinutes}:${displaySeconds} ${ampm}`;
    }
}

function updateDateDisplay(date) {
    const dateElement = document.getElementById('currentDate');
    if (dateElement) {
        const options = { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' };
        dateElement.textContent = date.toLocaleDateString('en-US', options);
    }
}

// Legacy function for compatibility
function updateDate() {
    updateDateTime();
}