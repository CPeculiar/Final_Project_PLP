// Navigation functionality
document.addEventListener('DOMContentLoaded', function() {
    initializeApp();
});

function initializeApp() {
    setupNavigation();
    loadClimateData();
    initializeCharts();
    initializeMap();
    loadClimateNews();
}

function setupNavigation() {
    const navLinks = document.querySelectorAll('.nav-link');
    const sections = document.querySelectorAll('.section');

    navLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const targetId = link.getAttribute('href').substring(1);
            
            // Update active nav link
            navLinks.forEach(l => l.classList.remove('active'));
            link.classList.add('active');
            
            // Show target section
            sections.forEach(s => s.classList.remove('active'));
            document.getElementById(targetId).classList.add('active');
        });
    });
}

// Load real climate data from backend API
async function loadClimateData() {
    try {
        const response = await fetch('/api/climate');
        const climateData = await response.json();
        
        // Update metrics with animation
        animateValue('global-temp', 0, climateData.globalTemp, 2000, '°C');
        animateValue('co2-level', 0, climateData.co2Level, 2000, ' ppm');
        animateValue('ice-extent', 0, climateData.iceExtent, 2000, 'M km²');
        animateValue('sea-level', 0, climateData.seaLevel, 2000, ' mm/yr');
    } catch (error) {
        console.error('Error loading climate data:', error);
        // Fallback to demo data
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

// Chart initialization
let temperatureChart, co2Chart;

function initializeCharts() {
    initTemperatureChart();
    initCO2Chart();
}

async function initTemperatureChart() {
    const ctx = document.getElementById('temperatureChart').getContext('2d');
    
    try {
        const response = await fetch('/api/temperature-history?days=30');
        const tempData = await response.json();
        
        const labels = tempData.map(item => {
            const date = new Date(item.date);
            return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
        });
        const data = tempData.map(item => item.temperature);
        
        createTemperatureChart(ctx, labels, data);
    } catch (error) {
        console.error('Error loading temperature data:', error);
        // Fallback to demo data
        const labels = [];
        const data = [];
        const today = new Date();
        
        for (let i = 29; i >= 0; i--) {
            const date = new Date(today);
            date.setDate(date.getDate() - i);
            labels.push(date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' }));
            
            const baseTemp = 15 + Math.sin((date.getMonth() / 12) * 2 * Math.PI) * 10;
            const dailyVariation = (Math.random() - 0.5) * 4;
            data.push(baseTemp + dailyVariation);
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
            maintainAspectRatio: false,
            plugins: {
                legend: {
                    display: false
                }
            },
            scales: {
                y: {
                    beginAtZero: false,
                    grid: {
                        color: 'rgba(0,0,0,0.1)'
                    }
                },
                x: {
                    grid: {
                        display: false
                    }
                }
            }
        }
    });
}

async function initCO2Chart() {
    const ctx = document.getElementById('co2Chart').getContext('2d');
    
    try {
        const response = await fetch('/api/co2-history?months=12');
        const co2Data = await response.json();
        
        const labels = co2Data.map(item => {
            const date = new Date(item.month + '-01');
            return date.toLocaleDateString('en-US', { month: 'short', year: '2-digit' });
        });
        const data = co2Data.map(item => item.co2);
        
        createCO2Chart(ctx, labels, data);
    } catch (error) {
        console.error('Error loading CO2 data:', error);
        // Fallback to demo data
        const labels = [];
        const data = [];
        const today = new Date();
        
        for (let i = 11; i >= 0; i--) {
            const date = new Date(today);
            date.setMonth(date.getMonth() - i);
            labels.push(date.toLocaleDateString('en-US', { month: 'short', year: '2-digit' }));
            
            const baseCO2 = 415 + (11 - i) * 0.5;
            const monthlyVariation = (Math.random() - 0.5) * 2;
            data.push(baseCO2 + monthlyVariation);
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
            maintainAspectRatio: false,
            plugins: {
                legend: {
                    display: false
                }
            },
            scales: {
                y: {
                    beginAtZero: false,
                    min: 410,
                    grid: {
                        color: 'rgba(0,0,0,0.1)'
                    }
                },
                x: {
                    grid: {
                        display: false
                    }
                }
            }
        }
    });
}

// Map initialization
let climateMap;

function initializeMap() {
    climateMap = L.map('climateMap').setView([20, 0], 2);
    
    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
        attribution: '© OpenStreetMap contributors'
    }).addTo(climateMap);
    
    // Add temperature markers for major cities
    const cities = [
        { name: 'New York', lat: 40.7128, lng: -74.0060, temp: 12.3 },
        { name: 'London', lat: 51.5074, lng: -0.1278, temp: 9.8 },
        { name: 'Tokyo', lat: 35.6762, lng: 139.6503, temp: 16.2 },
        { name: 'Sydney', lat: -33.8688, lng: 151.2093, temp: 18.7 },
        { name: 'Cairo', lat: 30.0444, lng: 31.2357, temp: 22.1 },
        { name: 'São Paulo', lat: -23.5505, lng: -46.6333, temp: 19.4 }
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

// Carbon footprint calculator with backend API
async function calculateFootprint() {
    const carMiles = parseFloat(document.getElementById('car-miles').value) || 0;
    const flights = parseFloat(document.getElementById('flights').value) || 0;
    const electricity = parseFloat(document.getElementById('electricity').value) || 0;
    const gas = parseFloat(document.getElementById('gas').value) || 0;
    const diet = document.getElementById('diet').value;
    const waste = parseFloat(document.getElementById('waste').value) || 0;
    
    try {
        const response = await fetch('/api/carbon-footprint', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({
                carMiles,
                flights,
                electricity,
                gas,
                diet,
                waste
            })
        });
        
        const result = await response.json();
        
        // Display result
        document.getElementById('total-footprint').textContent = result.total.toFixed(1);
        
        // Display recommendations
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

// Load climate news from backend API
async function loadClimateNews() {
    try {
        const response = await fetch('/api/climate-news');
        const newsData = await response.json();
        
        // Add icons based on category
        const categoryIcons = {
            'Temperature': '🌡️',
            'Energy': '⚡',
            'Ice': '🧊',
            'Ocean': '🌊',
            'Weather': '🌪️',
            'Policy': '📋'
        };
        
        const newsWithIcons = newsData.map(article => ({
            ...article,
            icon: categoryIcons[article.category] || '🌍'
        }));
        
        displayNews(newsWithIcons);
    } catch (error) {
        console.error('Error loading climate news:', error);
        // Fallback to demo data
        const fallbackNews = [
            {
                title: 'Global Temperature Reaches Record High This Month',
                summary: 'Scientists report unprecedented temperature levels worldwide.',
                date: new Date().toISOString().split('T')[0],
                icon: '🌡️'
            }
        ];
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
            year: 'numeric',
            month: 'long',
            day: 'numeric'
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

// Utility functions
function formatNumber(num) {
    return new Intl.NumberFormat().format(num);
}

function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}