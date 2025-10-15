# 🌍 Climate Insights - Real-time Climate Data Platform

A comprehensive web application for visualizing climate data, calculating carbon footprints, and staying informed about climate change. Built for **SDG 13: Climate Action**.

## 🚀 Features

### 📊 Climate Dashboard
- **Real-time Metrics**: Global temperature, CO₂ levels, Arctic ice extent, and sea level data
- **Interactive Charts**: Temperature trends and CO₂ concentration visualizations
- **Global Climate Map**: Interactive world map showing temperature data for major cities
- **Animated Counters**: Smooth animations for key climate indicators

### 🧮 Carbon Footprint Calculator
- **Personal Assessment**: Calculate your annual carbon footprint
- **Multiple Categories**: Transportation, energy usage, diet, and waste
- **Smart Recommendations**: Personalized tips to reduce your environmental impact
- **Visual Results**: Circular progress indicator showing your total emissions

### 📰 Climate News Feed
- **Latest Updates**: Curated climate science and environmental news
- **Visual Cards**: Clean, modern news presentation
- **Categorized Content**: Easy-to-browse climate information

## 🛠️ Technologies Used

- **Frontend**: HTML5, CSS3, JavaScript (ES6+)
- **Charts**: Chart.js for interactive data visualizations
- **Maps**: Leaflet.js for interactive climate mapping
- **Design**: Modern CSS Grid, Flexbox, and CSS animations
- **Responsive**: Mobile-first design approach

## 📁 Project Structure

```
PLP_Project/
├── index.html          # Main HTML file
├── styles.css          # CSS styles and responsive design
├── script.js           # JavaScript functionality
└── README.md           # Project documentation
```

## 🎯 SDG 13 Alignment

This project directly supports **SDG 13: Climate Action** by:

- **Raising Awareness**: Making climate data accessible and understandable
- **Promoting Action**: Providing tools to calculate and reduce carbon footprints
- **Education**: Sharing latest climate science and news
- **Data Visualization**: Converting complex climate data into actionable insights

## 🚀 Getting Started

1. **Clone or Download** the project files
2. **Open** `index.html` in your web browser
3. **Explore** the three main sections:
   - Dashboard: View real-time climate metrics and charts
   - Calculator: Calculate your personal carbon footprint
   - News: Read the latest climate updates

## 💡 Key Features Explained

### Climate Dashboard
- Displays key climate indicators with smooth animations
- Interactive temperature and CO₂ charts using Chart.js
- Global temperature map with city-specific data points
- Color-coded temperature visualization

### Carbon Calculator
- Comprehensive footprint calculation covering:
  - Transportation (car usage, flights)
  - Energy consumption (electricity, gas bills)
  - Lifestyle choices (diet, waste generation)
- Personalized recommendations based on your inputs
- Visual feedback with circular progress indicator

### Climate News
- Curated climate-related news articles
- Clean, card-based layout for easy reading
- Date formatting and categorization
- Responsive grid layout

## 🎨 Design Features

- **Modern UI**: Clean, professional interface with glassmorphism effects
- **Responsive Design**: Works perfectly on desktop, tablet, and mobile
- **Smooth Animations**: Engaging user experience with CSS transitions
- **Color Scheme**: Climate-themed gradient backgrounds
- **Typography**: Inter font for excellent readability

## 🔧 Customization

### Adding Real Data Sources
To connect real climate APIs, modify the `loadClimateData()` function in `script.js`:

```javascript
async function loadClimateData() {
    // Replace with actual API calls
    const response = await fetch('YOUR_CLIMATE_API_ENDPOINT');
    const data = await response.json();
    // Update UI with real data
}
```

### Extending the Calculator
Add new carbon footprint categories by modifying the `calculateFootprint()` function and adding corresponding HTML form elements.

### Customizing the Map
Add more cities or data points by extending the `cities` array in the `initializeMap()` function.

## 📱 Browser Compatibility

- ✅ Chrome (recommended)
- ✅ Firefox
- ✅ Safari
- ✅ Edge
- ✅ Mobile browsers

## 🌟 Future Enhancements

- Integration with real climate APIs (OpenWeatherMap, NASA Climate Data)
- User accounts and footprint tracking over time
- Social sharing of climate insights
- Offline functionality with service workers
- Advanced data filtering and comparison tools

## 🤝 Contributing

This project was built as part of the PLP Bootcamp Grand Finale. Feel free to:
- Report bugs or suggest improvements
- Add new features or data sources
- Enhance the UI/UX design
- Improve accessibility features

## 📄 License

This project is open source and available under the MIT License.

## 🎓 About

Created as part of the **PLP Bootcamp Grand Finale** project, focusing on **SDG 13: Climate Action**. This platform demonstrates modern web development skills while addressing one of the world's most pressing challenges - climate change.

---

**Built with ❤️ for a sustainable future** 🌱