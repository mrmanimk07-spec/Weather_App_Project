# Weather Forecast App

A simple and responsive Weather Forecast Application built using HTML, CSS, and JavaScript.  
This application fetches real-time weather data using the OpenWeather API.

---

# Features

- Search weather by city name
- Real-time weather updates
- Displays:
  - Temperature
  - Humidity
  - Weather Condition
  - Wind Speed
- Responsive user interface
- Error handling for invalid city names

---

# Technologies Used

- HTML5
- CSS3
- JavaScript (ES6)
- OpenWeather API

---

# Project Structure

```bash
Weather-App/
│
├── index.html
├── style.css
├── script.js
└── README.md
```

---

# How the Project Works

1. User enters a city name.
2. JavaScript captures the city name.
3. Fetch API sends request to OpenWeather API.
4. API returns weather data in JSON format.
5. JavaScript processes the data.
6. Weather details are displayed dynamically on the webpage.

---

# Setup Instructions

## Step 1 — Clone Repository

```bash
git clone https://github.com/your-username/Weather-App.git
```

---

## Step 2 — Open Project Folder

Open the folder in VS Code.

---

## Step 3 — Generate OpenWeather API Key

Visit:

https://openweathermap.org/api

Create an account and generate an API key.

---

## Step 4 — Add API Key

Open `script.js`

Replace:

```javascript
const apiKey = "YOUR_API_KEY";
```

with:

```javascript
const apiKey = "YOUR_REAL_API_KEY";
```

---

## Step 5 — Run the Project

Install Live Server extension in VS Code.

Right click `index.html`

Click:

```text
Open with Live Server
```

---

# Sample Output

```text
City: Mumbai
Temperature: 30°C
Humidity: 70%
Weather: Clear Sky
Wind Speed: 5 km/h
```

---

# JavaScript Concepts Used

- DOM Manipulation
- Fetch API
- Async/Await
- JSON Handling
- Event Handling
- Error Handling

---

# Future Enhancements

- 5-Day Weather Forecast
- Weather Icons
- Dark Mode
- Current Location Weather
- Responsive Mobile Design
- Search History

---

# Common Errors and Fixes

## Invalid API Key

- Ensure correct API key is used
- Wait for API activation

---

## City Not Found

- Enter valid city names

---

## Failed to Fetch

- Check internet connection
- Use Live Server instead of opening HTML directly

---

# Author

Manikandan M

---

# License

This project is open source and free to use.
