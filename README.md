# 🗺️ Real-Time Location Tracker

A modern web application that enables real-time location sharing and tracking among multiple users on an interactive map.

![License](https://img.shields.io/badge/license-ISC-blue.svg)
![Node.js](https://img.shields.io/badge/node.js-14%2B-green.svg)
![Socket.IO](https://img.shields.io/badge/socket.io-4.8.1-black.svg)
![Express](https://img.shields.io/badge/express-5.1.0-lightgrey.svg)

## 🚀 Features

- **Real-time Location Sharing**: Share your location with others instantly
- **Interactive Map**: Powered by Leaflet.js for smooth map interactions
- **Multi-user Support**: Multiple users can connect and track each other simultaneously
- **Responsive Design**: Works seamlessly on desktop and mobile devices
- **Live Updates**: See location changes in real-time without page refresh
- **User Management**: Automatic marker cleanup when users disconnect

## 🛠️ Tech Stack

- **Backend**: Node.js, Express.js
- **Real-time Communication**: Socket.IO (WebSockets)
- **Frontend**: HTML5, CSS3, JavaScript (ES6+)
- **Templating**: EJS (Embedded JavaScript)
- **Maps**: Leaflet.js with OpenStreetMap tiles
- **Geolocation**: HTML5 Geolocation API

## 📋 Prerequisites

Before running this application, make sure you have:

- [Node.js](https://nodejs.org/) (version 14.0.0 or higher)
- [npm](https://www.npmjs.com/) (comes with Node.js)
- A modern web browser with geolocation support
- Internet connection (for map tiles)

## 🔧 Installation & Setup

### 1. Clone the Repository
```bash
git clone https://github.com/ayushh9999/Real-Time-Tracker.git
cd Real-Time-Tracker
```

### 2. Install Dependencies
```bash
npm install
```

### 3. Start the Application
```bash
# For production
npm start

# For development (auto-restart on file changes)
npm run dev
```

### 4. Open in Browser
Navigate to `http://localhost:3000` in your web browser.

## 🎮 How to Use

1. **Open the Application**: Go to `http://localhost:3000`
2. **Grant Location Permission**: Allow the browser to access your location when prompted
3. **Share the URL**: Send the same URL to friends/colleagues
4. **Track Each Other**: Watch as everyone's locations appear on the map in real-time
5. **Move Around**: See locations update automatically as people move

## 📱 Mobile Usage

The app is fully responsive and works great on mobile devices:
- Open the URL in your mobile browser
- Add to home screen for app-like experience
- Location tracking works in background
- Touch-friendly map controls

## 📁 Project Structure

```
realtime-tracker/
├── app.js                 # Main server file
├── package.json           # Project dependencies and scripts
├── package-lock.json      # Dependency lock file
├── README.md             # Project documentation
├── SETUP.md              # Detailed setup instructions
├── public/               # Static files
│   ├── css/
│   │   └── style.css     # Application styles
│   └── js/
│       └── script.js     # Client-side JavaScript
├── views/                # EJS templates
│   └── index.ejs         # Main page template
└── node_modules/         # Dependencies (auto-generated)
```

## 🔄 How It Works

### Architecture Overview
```
[Browser] ↔ [Socket.IO] ↔ [Express Server] ↔ [Socket.IO] ↔ [Other Browsers]
    ↓                                                           ↓
[Geolocation API]                                        [Leaflet Map]
```

### Data Flow
1. **Location Capture**: Browser's geolocation API gets user's coordinates
2. **Send to Server**: Socket.IO sends location data to Express server
3. **Broadcast**: Server broadcasts location to all connected clients
4. **Map Update**: Each client updates their map with new user positions
5. **Real-time Sync**: Process repeats continuously for live tracking

## 🎨 Customization

### Changing Map Style
Edit `public/js/script.js` to use different map tiles:
```javascript
// Current: OpenStreetMap
L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png')

// Alternative: Satellite view
L.tileLayer('https://{s}.tile.opentopomap.org/{z}/{x}/{y}.png')
```

### Adjusting Update Frequency
Modify geolocation options in `public/js/script.js`:
```javascript
{
    enableHighAccuracy: true,
    maximumAge: 0,        // Change to 30000 for less frequent updates
    timeout: 5000
}
```

### Styling the Interface
Customize appearance in `public/css/style.css`

## 🌐 Deployment

### Local Network Access
To allow others on your network to access the app:
1. Find your local IP address
2. Update server to listen on all interfaces:
   ```javascript
   server.listen(PORT, '0.0.0.0', () => {
       console.log(`Server running on http://0.0.0.0:${PORT}`);
   });
   ```
3. Share your IP: `http://YOUR_IP:3000`

### Cloud Deployment
The app can be deployed on:
- **Heroku**: Add `Procfile` with `web: node app.js`
- **Vercel**: Configure as Node.js project
- **Railway**: Direct deployment from GitHub
- **DigitalOcean**: Deploy on a droplet

## 🔒 Privacy & Security

- **Location Data**: Not stored permanently, only shared in real-time
- **User Privacy**: No personal information collected
- **HTTPS Recommended**: Use HTTPS in production for geolocation API
- **Network Security**: Consider implementing user authentication for private groups

## 🐛 Troubleshooting

### Common Issues

**Location not working:**
- Ensure HTTPS (required for geolocation in production)
- Check browser permissions
- Verify GPS is enabled on device

**Map not loading:**
- Check internet connection
- Verify Leaflet.js CDN is accessible
- Clear browser cache

**Users not seeing each other:**
- Confirm all users are on the same URL
- Check browser console for errors
- Verify Socket.IO connection

**Mobile issues:**
- Ensure location services are enabled
- Check mobile browser compatibility
- Try different browsers (Chrome, Safari, Firefox)

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch: `git checkout -b feature/new-feature`
3. Commit changes: `git commit -m 'Add new feature'`
4. Push to branch: `git push origin feature/new-feature`
5. Submit a pull request

## 📝 License

This project is licensed under the ISC License - see the LICENSE file for details.

## 👨‍💻 Author

**Ayush Mondal**
- GitHub: [@ayushh9999](https://github.com/ayushh9999)

## 🙏 Acknowledgments

- [Socket.IO](https://socket.io/) for real-time communication
- [Leaflet.js](https://leafletjs.com/) for interactive maps
- [OpenStreetMap](https://www.openstreetmap.org/) for map tiles
- [Express.js](https://expressjs.com/) for the web framework

## 📞 Support

If you encounter any issues or have questions:
1. Check the [Issues](https://github.com/ayushh9999/Real-Time-Tracker/issues) page
2. Create a new issue with details
3. Include browser version, device type, and error messages

---

⭐ **Star this repository if you found it helpful!**
