const express = require('express');
const cors = require('cors');
const path = require('path');
const fs = require('fs').promises;

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());
app.use(express.static('.'));

// Climate data storage
let climateData = {
    temperature: [],
    co2: [],
    users: [],
    footprints: []
};

// Load data on startup
async function loadData() {
    try {
        const data = await fs.readFile('data.json', 'utf8');
        climateData = JSON.parse(data);
    } catch (error) {
        console.log('No existing data file, starting fresh');
    }
}

// Save data
async function saveData() {
    await fs.writeFile('data.json', JSON.stringify(climateData, null, 2));
}

// API Routes
app.get('/api/climate', (req, res) => {
    const currentData = {
        globalTemp: 15.2 + (Math.random() - 0.5) * 0.5,
        co2Level: 421.3 + (Math.random() - 0.5) * 2,
        iceExtent: 4.72 - Math.random() * 0.1,
        seaLevel: 3.4 + Math.random() * 0.2,
        timestamp: new Date().toISOString()
    };
    
    climateData.temperature.push({
        value: currentData.globalTemp,
        timestamp: currentData.timestamp
    });
    
    if (climateData.temperature.length > 100) {
        climateData.temperature = climateData.temperature.slice(-100);
    }
    
    res.json(currentData);
});

app.get('/api/temperature-history', (req, res) => {
    const days = parseInt(req.query.days) || 7;
    const data = [];
    const now = new Date();
    
    for (let i = days - 1; i >= 0; i--) {
        const date = new Date(now);
        date.setDate(date.getDate() - i);
        
        const baseTemp = 15 + Math.sin((date.getMonth() / 12) * 2 * Math.PI) * 10;
        const variation = (Math.random() - 0.5) * 4;
        
        data.push({
            date: date.toISOString().split('T')[0],
            temperature: baseTemp + variation
        });
    }
    
    res.json(data);
});

app.get('/api/co2-history', (req, res) => {
    const months = parseInt(req.query.months) || 3;
    const data = [];
    const now = new Date();
    
    for (let i = months - 1; i >= 0; i--) {
        const date = new Date(now);
        date.setMonth(date.getMonth() - i);
        
        const baseCO2 = 415 + (months - 1 - i) * 0.5;
        const variation = (Math.random() - 0.5) * 2;
        
        data.push({
            month: date.toISOString().slice(0, 7),
            co2: baseCO2 + variation
        });
    }
    
    res.json(data);
});

app.post('/api/carbon-footprint', async (req, res) => {
    const { carMiles, flights, electricity, gas, diet, waste } = req.body;
    
    let totalFootprint = 0;
    const breakdown = {};
    
    // Transportation
    const transportEmissions = (carMiles * 52 * 0.0004) + (flights * 0.5);
    breakdown.transport = transportEmissions;
    totalFootprint += transportEmissions;
    
    // Energy
    const energyEmissions = (electricity * 12 * 0.0007) + (gas * 12 * 0.0053);
    breakdown.energy = energyEmissions;
    totalFootprint += energyEmissions;
    
    // Diet
    const dietMultipliers = { meat: 2.5, moderate: 1.8, vegetarian: 1.2, vegan: 0.8 };
    const dietEmissions = dietMultipliers[diet] || 1.8;
    breakdown.diet = dietEmissions;
    totalFootprint += dietEmissions;
    
    // Waste
    const wasteEmissions = waste * 52 * 0.01;
    breakdown.waste = wasteEmissions;
    totalFootprint += wasteEmissions;
    
    const result = {
        total: totalFootprint,
        breakdown,
        recommendations: generateRecommendations({ carMiles, flights, electricity, gas, diet, waste }),
        timestamp: new Date().toISOString()
    };
    
    climateData.footprints.push(result);
    await saveData();
    
    res.json(result);
});

function generateRecommendations(inputs) {
    const recommendations = [];
    
    if (inputs.carMiles > 100) {
        recommendations.push({
            category: 'Transportation',
            title: 'Reduce Car Usage',
            description: 'Consider carpooling, public transport, or electric vehicles',
            impact: 'Could save 2-4 tons CO₂/year'
        });
    }
    
    if (inputs.flights > 2) {
        recommendations.push({
            category: 'Transportation',
            title: 'Limit Air Travel',
            description: 'Choose virtual meetings or offset flights',
            impact: 'Could save 1-3 tons CO₂/year'
        });
    }
    
    if (inputs.electricity > 150) {
        recommendations.push({
            category: 'Energy',
            title: 'Energy Efficiency',
            description: 'Switch to LED bulbs and renewable energy',
            impact: 'Could save 1-2 tons CO₂/year'
        });
    }
    
    if (inputs.diet === 'meat') {
        recommendations.push({
            category: 'Diet',
            title: 'Reduce Meat Consumption',
            description: 'Try 2-3 plant-based meals per week',
            impact: 'Could save 0.5-1 ton CO₂/year'
        });
    }
    
    return recommendations;
}

app.get('/api/climate-news', (req, res) => {
    const news = [
        {
            id: 1,
            title: 'Global Temperature Reaches Record High This Month',
            summary: 'Scientists report unprecedented temperature levels worldwide.',
            content: 'Detailed analysis shows global temperatures have reached new records...',
            date: new Date(Date.now() - 86400000).toISOString(),
            category: 'Temperature',
            source: 'Climate Science Institute'
        },
        {
            id: 2,
            title: 'Renewable Energy Adoption Accelerates',
            summary: 'Solar and wind installations increase by 40% globally.',
            content: 'New data reveals significant growth in renewable energy...',
            date: new Date(Date.now() - 172800000).toISOString(),
            category: 'Energy',
            source: 'Green Energy Report'
        },
        {
            id: 3,
            title: 'Arctic Ice Melting Faster Than Predicted',
            summary: 'Satellite data shows accelerated ice loss in polar regions.',
            content: 'Latest measurements indicate Arctic sea ice is disappearing...',
            date: new Date(Date.now() - 259200000).toISOString(),
            category: 'Ice',
            source: 'Polar Research Center'
        }
    ];
    
    res.json(news);
});

app.get('/api/statistics', async (req, res) => {
    const stats = {
        totalUsers: climateData.footprints.length,
        averageFootprint: climateData.footprints.length > 0 
            ? climateData.footprints.reduce((sum, fp) => sum + fp.total, 0) / climateData.footprints.length 
            : 0,
        dataPoints: climateData.temperature.length,
        lastUpdated: new Date().toISOString()
    };
    
    res.json(stats);
});

// Serve the main page
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'index.html'));
});

// Start server
async function startServer() {
    await loadData();
    app.listen(PORT, () => {
        console.log(`🌍 Climate Insights Server running on http://localhost:${PORT}`);
        console.log('📊 API endpoints available:');
        console.log('  GET  /api/climate - Current climate data');
        console.log('  GET  /api/temperature-history - Temperature trends');
        console.log('  GET  /api/co2-history - CO2 concentration data');
        console.log('  POST /api/carbon-footprint - Calculate footprint');
        console.log('  GET  /api/climate-news - Latest climate news');
        console.log('  GET  /api/statistics - Platform statistics');
    });
}

startServer().catch(console.error);