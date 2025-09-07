/**
 * REAL-TIME LOCATION TRACKER - CLIENT SIDE
 * 
 * This file handles the browser-side functionality:
 * 1. Connecting to the server via Socket.IO
 * 2. Getting user's current location using browser's geolocation API
 * 3. Sending location data to the server
 * 4. Displaying an interactive map with user markers
 * 5. Updating markers when users move or disconnect
 */

// ========== ESTABLISH CONNECTION TO SERVER ==========

const socket = io(); // Create a Socket.IO connection to our server (automatically connects to current domain)

// ========== GEOLOCATION SETUP ==========
/**
 * Use the browser's built-in geolocation API to track user's location
 * This requires user permission and only works on HTTPS or localhost
 */

if (navigator.geolocation) {
    // Browser supports geolocation - start watching user's position
    
    /**
     * watchPosition() continuously monitors location changes
     * It's better than getCurrentPosition() because it updates automatically when user moves
     */
    navigator.geolocation.watchPosition(
        // ===== SUCCESS CALLBACK =====
        // This function runs every time a new location is obtained
        (position) => {
            // Extract coordinates from the position object
            const { latitude, longitude } = position.coords;
            
            console.log('Location updated:', latitude, longitude); // Debug log
            
            // Send the new location to the server immediately
            // Server will then broadcast this to all other connected users
            socket.emit('send-location', { latitude, longitude });
        },
        
        // ===== ERROR CALLBACK =====
        // This function runs if there's an error getting location
        (error) => {
            console.error('Geolocation error:', error);
            
            // Show user-friendly error messages based on error type
            switch(error.code) {
                case error.PERMISSION_DENIED:
                    alert("Location access denied by user. Please enable location sharing to use this app.");
                    break;
                case error.POSITION_UNAVAILABLE:
                    alert("Location information is unavailable.");
                    break;
                case error.TIMEOUT:
                    alert("Location request timed out.");
                    break;
                default:
                    alert("An unknown error occurred while retrieving location.");
                    break;
            }
        },
        
        // ===== GEOLOCATION OPTIONS =====
        {
            enableHighAccuracy: true,  // Use GPS if available (more accurate but uses more battery)
            maximumAge: 0,            // Don't use cached location data - always get fresh location
            timeout: 5000             // Give up after 5 seconds if no response
        }
    );
} else {
    // Browser doesn't support geolocation
    console.error('Geolocation is not supported by this browser.');
    alert('Your browser does not support geolocation. Please use a modern browser.');
}

// ========== MAP INITIALIZATION ==========
/**
 * Create an interactive map using Leaflet.js library
 * Leaflet is a popular open-source JavaScript library for mobile-friendly interactive maps
 */

// Create map instance and set initial view
// [0, 0] = starting coordinates (equator, prime meridian)
// 16 = zoom level (higher number = more zoomed in)
const map = L.map('map').setView([0, 0], 16);

/**
 * Add map tiles (the actual map images) from OpenStreetMap
 * Tiles are small square images that combine to form the complete map
 * OpenStreetMap is a free, open-source map service
 */
L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
    attribution: '© OpenStreetMap contributors | Built by Ayush', // Copyright notice
    maxZoom: 19, // Maximum zoom level allowed
    minZoom: 3   // Minimum zoom level allowed
}).addTo(map);

// ========== MARKER MANAGEMENT ==========
/**
 * Keep track of all user markers on the map
 * Each user gets a unique marker identified by their socket ID
 */

const markers = {}; // Object to store markers: { socketId: markerObject }

// ========== SOCKET.IO EVENT LISTENERS ==========
/**
 * Listen for events from the server and respond accordingly
 */

// ===== RECEIVE LOCATION UPDATES =====
/**
 * When the server sends location data (from any user including ourselves):
 * 1. Update the map to center on the new location
 * 2. Create or update the marker for that user
 */
socket.on('receive-location', (data) => {
    // Extract user ID and coordinates from the data sent by server
    const { id, latitude, longitude } = data;
    
    console.log('Received location update for user:', id, latitude, longitude); // Debug log
    
    // Center the map on the new location
    // This ensures users can always see the latest activity
    map.setView([latitude, longitude]);
    
    // Check if this user already has a marker on the map
    if (markers[id]) {
        // User already exists - just update their marker position
        // This is more efficient than creating a new marker
        markers[id].setLatLng([latitude, longitude]);
        console.log('Updated existing marker for user:', id);
    } else {
        // New user - create a new marker and add it to the map
        markers[id] = L.marker([latitude, longitude])
            .addTo(map)
            .bindPopup(`User: ${id.substring(0, 8)}...`) // Show partial ID in popup
            .openPopup();
        
        console.log('Created new marker for user:', id);
    }
});

// ===== HANDLE USER DISCONNECTIONS =====
/**
 * When a user disconnects (closes browser, loses internet, etc.):
 * 1. Remove their marker from the map
 * 2. Clean up the marker reference to free memory
 */
socket.on('user-disconnected', (id) => {
    console.log('User disconnected:', id);
    
    // Check if the disconnected user has a marker on our map
    if (markers[id]) {
        // Remove the marker from the map display
        map.removeLayer(markers[id]);
        
        // Delete the marker reference from our tracking object
        // This prevents memory leaks
        delete markers[id];
        
        console.log('Removed marker for disconnected user:', id);
    }
});

// ========== CONNECTION STATUS LOGGING ==========
/**
 * Log connection events for debugging purposes
 */

socket.on('connect', () => {
    console.log('Connected to server with ID:', socket.id);
});

socket.on('disconnect', () => {
    console.log('Disconnected from server');
});