// Configuration - works for both local and deployed
const API_BASE_URL = window.location.hostname === 'localhost' 
    ? 'http://localhost:3000' 
    : 'https://your-render-app.onrender.com'; // Replace with your Render URL

// Navigation functionality
document.addEventListener('DOMContentLoaded', function() {
    initializeApp();
});

function initializeApp() {
    setupNavigation();
    showLoadingState();
    
    // Load core data first
    loadClimateData();
    
    // Lazy load heavy components
    setTimeout(() => initializeCharts(), 300);
    setTimeout(() => initializeMap(), 600);
    setTimeout(() => loadClimateNews(), 900);
}

function setupNavigation() {
    const navLinks = document.querySelectorAll('.nav-link');
    const sections = document.querySelectorAll('.section');

    navLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const targetId = link.getAttribute('href').substring(1);
            
            navLinks.forEach(l => l.classList.remove('active'));
            link.classList.add('active');
            
            sections.forEach(s => s.classList.remove('active'));
            document.getElementById(targetId).classList.add('active');
            
            // Lazy load section content
            if (targetId === 'dashboard' && !temperatureChart) {
                setTimeout(() => initializeCharts(), 100);
            }
            if (targetId === 'news' && !document.getElementById('news-container').hasChildNodes()) {
                loadClimateNews();
            }
        });
    });
}

async function loadClimateData() {
    try {
        const response = await fetch(`${API_BASE_URL}/api/climate`);
        const climateData = await response.json();
        
        animateValue('global-temp', 0, climateData.globalTemp, 2000, '°C');
        animateValue('co2-level', 0, climateData.co2Level, 2000, ' ppm');
        animateValue('ice-extent', 0, climateData.iceExtent, 2000, 'M km²');
        animateValue('sea-level', 0, climateData.seaLevel, 2000, ' mm/yr');
    } catch (error) {
        console.error('Error loading climate data:', error);
        animateValue('global-temp', 0, 15.2, 2000, '°C');
        animateValue('co2-level', 0, 421.3, 2000, ' ppm');
        animateValue('ice-extent', 0, 4.72, 2000, 'M km²');
        animateValue('sea-level', 0, 3.4, 2000, ' mm/yr');
    }
}

function animateValue(elementId, start, end, duration, suffix = '') {
    const element = document.getElementById(elementId);
    const startTime = performance.now();
    
    function update(currentTime) {
        const elapsed = currentTime - startTime;
        const progress = Math.min(elapsed / duration, 1);
        const current = start + (end - start) * progress;
        
        element.textContent = current.toFixed(1) + suffix;
        
        if (progress < 1) {
            requestAnimationFrame(update);
        }
    }
    
    requestAnimationFrame(update);
}

let temperatureChart, co2Chart;

function initializeCharts() {
    // Only load charts when dashboard is visible
    if (document.getElementById('dashboard').classList.contains('active')) {
        initTemperatureChart();
        setTimeout(() => initCO2Chart(), 300);
    }
}

function showLoadingState() {
    document.getElementById('global-temp').textContent = 'Loading...';
    document.getElementById('co2-level').textContent = 'Loading...';
    document.getElementById('ice-extent').textContent = 'Loading...';
    document.getElementById('sea-level').textContent = 'Loading...';
}

async function initTemperatureChart() {
    const ctx = document.getElementById('temperatureChart').getContext('2d');
    
    try {
        const response = await fetch(`${API_BASE_URL}/api/temperature-history?days=7`);
        const tempData = await response.json();
        
        const labels = tempData.map(item => {
            const date = new Date(item.date);
            return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
        });
        const data = tempData.map(item => item.temperature);
        
        createTemperatureChart(ctx, labels, data);
    } catch (error) {
        console.error('Error loading temperature data:', error);
        // 7 days fallback data
        const labels = [];
        const data = [];
        const today = new Date();
        
        for (let i = 6; i >= 0; i--) {
            const date = new Date(today);
            date.setDate(date.getDate() - i);
            labels.push(date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' }));
            
            const baseTemp = 15 + (Math.random() - 0.5) * 2;
            data.push(baseTemp);
        }
        
        createTemperatureChart(ctx, labels, data);
    }
}

function createTemperatureChart(ctx, labels, data) {
    temperatureChart = new Chart(ctx, {
        type: 'line',
        data: {
            labels: labels,
            datasets: [{
                label: 'Global Average Temperature (°C)',
                data: data,
                borderColor: '#667eea',
                backgroundColor: 'rgba(102, 126, 234, 0.1)',
                borderWidth: 3,
                fill: true,
                tension: 0.4
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: true,
            aspectRatio: 2,
            plugins: { legend: { display: false } },
            scales: {
                y: { beginAtZero: false, grid: { color: 'rgba(0,0,0,0.1)' } },
                x: { grid: { display: false } }
            }
        }
    });
}

async function initCO2Chart() {
    const ctx = document.getElementById('co2Chart').getContext('2d');
    
    try {
        const response = await fetch(`${API_BASE_URL}/api/co2-history?months=3`);
        const co2Data = await response.json();
        
        const labels = co2Data.map(item => {
            const date = new Date(item.month + '-01');
            return date.toLocaleDateString('en-US', { month: 'short', year: '2-digit' });
        });
        const data = co2Data.map(item => item.co2);
        
        createCO2Chart(ctx, labels, data);
    } catch (error) {
        console.error('Error loading CO2 data:', error);
        // 3 months fallback data
        const labels = [];
        const data = [];
        const today = new Date();
        
        for (let i = 2; i >= 0; i--) {
            const date = new Date(today);
            date.setMonth(date.getMonth() - i);
            labels.push(date.toLocaleDateString('en-US', { month: 'short', year: '2-digit' }));
            
            const baseCO2 = 420 + i * 0.3;
            data.push(baseCO2);
        }
        
        createCO2Chart(ctx, labels, data);
    }
}

function createCO2Chart(ctx, labels, data) {
    co2Chart = new Chart(ctx, {
        type: 'bar',
        data: {
            labels: labels,
            datasets: [{
                label: 'CO₂ Concentration (ppm)',
                data: data,
                backgroundColor: 'rgba(118, 75, 162, 0.8)',
                borderColor: '#764ba2',
                borderWidth: 2
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: true,
            aspectRatio: 2,
            plugins: { legend: { display: false } },
            scales: {
                y: { beginAtZero: false, min: 410, grid: { color: 'rgba(0,0,0,0.1)' } },
                x: { grid: { display: false } }
            }
        }
    });
}

let climateMap;

function initializeMap() {
    if (!document.getElementById('dashboard').classList.contains('active')) return;
    
    climateMap = L.map('climateMap').setView([20, 0], 2);
    
    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
        attribution: '© OpenStreetMap contributors'
    }).addTo(climateMap);
    
    // Reduced cities for faster loading
    const cities = [
        { name: 'New York', lat: 40.7128, lng: -74.0060, temp: 12.3 },
        { name: 'London', lat: 51.5074, lng: -0.1278, temp: 9.8 },
        { name: 'Tokyo', lat: 35.6762, lng: 139.6503, temp: 16.2 }
    ];
    
    cities.forEach(city => {
        const color = getTemperatureColor(city.temp);
        L.circleMarker([city.lat, city.lng], {
            radius: 8,
            fillColor: color,
            color: '#fff',
            weight: 2,
            opacity: 1,
            fillOpacity: 0.8
        }).addTo(climateMap)
        .bindPopup(`<b>${city.name}</b><br>Temperature: ${city.temp}°C`);
    });
}

function getTemperatureColor(temp) {
    if (temp < 0) return '#0066cc';
    if (temp < 10) return '#00ccff';
    if (temp < 20) return '#66ff66';
    if (temp < 30) return '#ffff00';
    if (temp < 40) return '#ff6600';
    return '#ff0000';
}

async function calculateFootprint() {
    const carMiles = parseFloat(document.getElementById('car-miles').value) || 0;
    const flights = parseFloat(document.getElementById('flights').value) || 0;
    const electricity = parseFloat(document.getElementById('electricity').value) || 0;
    const gas = parseFloat(document.getElementById('gas').value) || 0;
    const diet = document.getElementById('diet').value;
    const waste = parseFloat(document.getElementById('waste').value) || 0;
    
    try {
        const response = await fetch(`${API_BASE_URL}/api/carbon-footprint`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ carMiles, flights, electricity, gas, diet, waste })
        });
        
        const result = await response.json();
        
        document.getElementById('total-footprint').textContent = result.total.toFixed(1);
        displayBackendRecommendations(result.recommendations);
        
    } catch (error) {
        console.error('Error calculating footprint:', error);
        alert('Error calculating footprint. Please try again.');
    }
}

function displayBackendRecommendations(recommendations) {
    const container = document.getElementById('recommendations');
    container.innerHTML = '<h3 style="color: #2c5aa0; margin-bottom: 1rem;">Recommendations to Reduce Your Footprint:</h3>';
    
    recommendations.forEach(rec => {
        const div = document.createElement('div');
        div.className = 'recommendation';
        div.innerHTML = `
            <h4>${rec.title}</h4>
            <p>${rec.description}</p>
            <small style="color: #27ae60; font-weight: 500;">${rec.impact}</small>
        `;
        container.appendChild(div);
    });
    
    if (recommendations.length === 0) {
        container.innerHTML += '<p style="color: #27ae60; font-weight: 500;">Great job! Your carbon footprint is already quite low.</p>';
    }
}

async function loadClimateNews() {
    try {
        const response = await fetch(`${API_BASE_URL}/api/climate-news`);
        const newsData = await response.json();
        
        const categoryIcons = {
            'Temperature': '🌡️', 'Energy': '⚡', 'Ice': '🧊',
            'Ocean': '🌊', 'Weather': '🌪️', 'Policy': '📋'
        };
        
        const newsWithIcons = newsData.map(article => ({
            ...article,
            icon: categoryIcons[article.category] || '🌍'
        }));
        
        displayNews(newsWithIcons);
    } catch (error) {
        console.error('Error loading climate news:', error);
        const fallbackNews = [{
            title: 'Global Temperature Reaches Record High This Month',
            summary: 'Scientists report unprecedented temperature levels worldwide.',
            date: new Date().toISOString().split('T')[0],
            icon: '🌡️'
        }];
        displayNews(fallbackNews);
    }
}

function displayNews(newsData) {
    const container = document.getElementById('news-container');
    container.innerHTML = '';
    
    newsData.forEach(article => {
        const newsCard = document.createElement('div');
        newsCard.className = 'news-card';
        
        const date = new Date(article.date).toLocaleDateString('en-US', {
            year: 'numeric', month: 'long', day: 'numeric'
        });
        
        newsCard.innerHTML = `
            <div class="news-image">${article.icon}</div>
            <div class="news-content">
                <h3 class="news-title">${article.title}</h3>
                <p class="news-summary">${article.summary}</p>
                <div class="news-date">${date}</div>
            </div>
        `;
        
        container.appendChild(newsCard);
    });
}