# 🌍 Climate Insights - Backend API

Backend API for the Climate Data Visualization Platform built for **SDG 13: Climate Action**.

## 🚀 Deployment on Render

1. Push this folder to GitHub
2. Connect to Render
3. Deploy as Web Service
4. Use `npm start` as start command

## 📡 API Endpoints

- `GET /api/climate` - Current climate data
- `GET /api/temperature-history` - Temperature trends
- `GET /api/co2-history` - CO₂ data
- `POST /api/carbon-footprint` - Calculate footprint
- `GET /api/climate-news` - Climate news
- `GET /api/statistics` - Platform stats

## 🔧 Environment Variables

- `NODE_ENV=production`
- `PORT=10000` (Render default)

## 📁 Files

- `server.js` - Express server
- `package.json` - Dependencies
- `render.yaml` - Render config

## 🌐 Live API

After deployment: `https://your-app.onrender.com`