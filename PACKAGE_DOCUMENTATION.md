# 📦 Package.json Documentation

This document explains the structure and purpose of our `package.json` file for the Real-Time Location Tracker project.

## 🎯 Project Information

| Field | Value | Purpose |
|-------|-------|---------|
| `name` | `realtime-tracker` | Project identifier for npm |
| `version` | `1.0.0` | Current version following semantic versioning |
| `description` | Full project description | Explains what the application does |
| `main` | `app.js` | Entry point file when project is imported |
| `author` | `Ayush Mondal` | Project creator |
| `license` | `ISC` | Open source license type |

## 🚀 NPM Scripts

### `npm start`
- **Command**: `node app.js`
- **Purpose**: Production command - starts the server using Node.js
- **When to use**: When deploying or running the final application

### `npm run dev`
- **Command**: `nodemon app.js`
- **Purpose**: Development command - automatically restarts server when files change
- **When to use**: During development for faster testing and debugging

### `npm test`
- **Command**: `echo "Error: no test specified" && exit 1`
- **Purpose**: Placeholder for future test implementation
- **Status**: Not implemented yet

## 📚 Dependencies (Runtime)

### `express` (^5.1.0)
- **Purpose**: Fast, minimalist web framework for Node.js
- **Usage**: Handles HTTP requests, serves static files, manages routes

### `socket.io` (^4.8.1)
- **Purpose**: Real-time bidirectional event-based communication library
- **Usage**: Enables WebSocket connections for real-time location sharing

### `ejs` (^3.1.10)
- **Purpose**: Embedded JavaScript templating engine for generating HTML
- **Usage**: Renders dynamic HTML pages (our index.ejs template)

## 🛠️ Dev Dependencies (Development Only)

### `nodemon` (^3.0.0)
- **Purpose**: Automatically restarts the server when file changes are detected
- **Usage**: Makes development faster by eliminating manual server restarts

## 🔧 Engine Requirements

### `node` (>=14.0.0)
- **Purpose**: Specify minimum Node.js version required
- **Reason**: Ensures compatibility with modern JavaScript features used in the project

## 🏷️ Keywords

The keywords help others discover this project:
- `realtime` - Real-time functionality
- `location` - GPS/location tracking
- `tracking` - Position monitoring
- `socket.io` - WebSocket technology
- `leaflet` - Map library used
- `express` - Web framework
- `geolocation` - Browser location API
- `websocket` - Real-time communication protocol
- `maps` - Interactive mapping
- `gps` - Global positioning system

## 📖 Usage Examples

```bash
# Install all dependencies
npm install

# Start development server (auto-restart on changes)
npm run dev

# Start production server
npm start

# Install a new dependency
npm install <package-name>

# Install a new dev dependency
npm install --save-dev <package-name>
```

## 🔄 Version Management

This project uses [Semantic Versioning](https://semver.org/):
- **MAJOR** version (1.x.x): Incompatible API changes
- **MINOR** version (x.1.x): New functionality (backward compatible)
- **PATCH** version (x.x.1): Bug fixes (backward compatible)

Current version: **1.0.0** (Initial release)
