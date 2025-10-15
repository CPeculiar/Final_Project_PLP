# 🚀 Deployment Guide - Climate Insights Platform

## 📁 Project Structure
```
PLP_Project/
├── climate-insights-frontend/    # Deploy to Vercel
│   ├── index.html
│   ├── styles.css
│   ├── script.js
│   ├── vercel.json
│   └── README.md
├── climate-insights-backend/     # Deploy to Render
│   ├── server.js
│   ├── package.json
│   ├── render.yaml
│   └── README.md
└── DEPLOYMENT_GUIDE.md
```

## 🔧 Step-by-Step Deployment

### 1. Create GitHub Repositories

```bash
# Create 2 separate repos on GitHub:
# 1. climate-insights-frontend
# 2. climate-insights-backend
```

### 2. Push Frontend to GitHub

```bash
cd climate-insights-frontend
git init
git add .
git commit -m "Initial frontend commit"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/climate-insights-frontend.git
git push -u origin main
```

### 3. Push Backend to GitHub

```bash
cd ../climate-insights-backend
git init
git add .
git commit -m "Initial backend commit"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/climate-insights-backend.git
git push -u origin main
```

### 4. Deploy Backend to Render

1. Go to [render.com](https://render.com)
2. Sign up/Login with GitHub
3. Click "New +" → "Web Service"
4. Connect your `climate-insights-backend` repo
5. Settings:
   - **Name**: `climate-insights-api`
   - **Environment**: `Node`
   - **Build Command**: `npm install`
   - **Start Command**: `npm start`
   - **Plan**: Free
6. Click "Create Web Service"
7. **Copy your Render URL** (e.g., `https://climate-insights-api.onrender.com`)

### 5. Update Frontend Configuration

1. Open `climate-insights-frontend/script.js`
2. Replace the API_BASE_URL:
```javascript
const API_BASE_URL = 'https://YOUR_RENDER_URL.onrender.com';
```
3. Commit and push changes:
```bash
git add script.js
git commit -m "Update API URL for production"
git push
```

### 6. Deploy Frontend to Vercel

1. Go to [vercel.com](https://vercel.com)
2. Sign up/Login with GitHub
3. Click "New Project"
4. Import your `climate-insights-frontend` repo
5. Settings:
   - **Framework Preset**: Other
   - **Root Directory**: `./`
   - **Build Command**: (leave empty)
   - **Output Directory**: `./`
6. Click "Deploy"
7. **Copy your Vercel URL** (e.g., `https://climate-insights.vercel.app`)

## ✅ Verification

### Test Your Deployed App:
1. Visit your Vercel URL
2. Check if data loads (may take 30s for Render to wake up)
3. Test carbon calculator
4. Verify all sections work

### API Health Check:
- Visit: `https://YOUR_RENDER_URL.onrender.com/api/climate`
- Should return JSON climate data

## 🔗 Final URLs

- **Frontend**: `https://YOUR_APP.vercel.app`
- **Backend API**: `https://YOUR_APP.onrender.com`

## 🎯 Submission Links

For your PLP project submission:
- **Live Demo**: Your Vercel URL
- **GitHub Frontend**: `https://github.com/YOUR_USERNAME/climate-insights-frontend`
- **GitHub Backend**: `https://github.com/YOUR_USERNAME/climate-insights-backend`
- **API Documentation**: Your Render URL + `/api/climate`

## 🚨 Important Notes

1. **Render Free Tier**: Backend sleeps after 15min inactivity (30s wake-up time)
2. **CORS**: Already configured for cross-origin requests
3. **Environment**: Production settings applied automatically
4. **SSL**: Both platforms provide HTTPS automatically

## 🎉 You're Done!

Your full-stack Climate Insights Platform is now live and ready for submission! 🌍✨