/**
 * REAL-TIME LOCATION TRACKER - SERVER SIDE
 * 
 * This is the main server file that handles:
 * 1. Setting up an Express.js web server
 * 2. Configuring Socket.IO for real-time communication
 * 3. Managing user connections and location data
 * 4. Broadcasting location updates to all connected users
 */

// ========== IMPORT REQUIRED DEPENDENCIES ==========

const express = require('express');      // Express.js: Web framework for Node.js to handle HTTP requests/responses
const app = express();                   // Create an Express application instance
const http = require('http');            // Node.js built-in HTTP module to create web servers
const path = require('path');            // Node.js built-in path module for working with file and directory paths

// ========== SOCKET.IO SETUP FOR REAL-TIME COMMUNICATION ==========

const socketio = require('socket.io');   // Socket.IO: Enables real-time bidirectional communication
const server = http.createServer(app);   // Create HTTP server using Express app
const io = socketio(server);             // Initialize Socket.IO and bind it to our HTTP server

// ========== EXPRESS APPLICATION CONFIGURATION ==========

app.set('view engine', 'ejs');          // Set EJS as template engine - allows us to render dynamic HTML pages
app.use(express.static(path.join(__dirname, 'public'))); // Serve static files (CSS, JS, images) from 'public' folder

// ========== SOCKET.IO CONNECTION HANDLING ==========
/**
 * This section handles real-time communication between server and clients
 * Each user who opens the website creates a Socket.IO connection
 */

io.on('connection', (socket) => {
    // When a new user connects, log their unique socket ID
    console.log('A user connected:', socket.id);
    
    // ===== LISTEN FOR LOCATION UPDATES FROM CLIENT =====
    /**
     * When a client sends their location data:
     * 1. Receive the latitude and longitude coordinates
     * 2. Broadcast this data to ALL connected clients
     * 3. Include the sender's socket ID so others can identify them on the map
     */
    socket.on("send-location", function(data) {
        // Broadcast location to all clients (including sender)
        // The spread operator (...data) includes all properties from the data object
        io.emit("receive-location", { id: socket.id, ...data });
    });
    
    // ===== HANDLE USER DISCONNECTION =====
    /**
     * When a user closes their browser or loses connection:
     * 1. Log the disconnection
     * 2. Tell all other users to remove this user's marker from their maps
     */
    socket.on('disconnect', () => {
        console.log('User disconnected:', socket.id);
        // Notify all remaining clients to remove the disconnected user's marker
        io.emit('user-disconnected', socket.id);
    });
});

// ========== ROUTE DEFINITIONS ==========
/**
 * Define what happens when users visit different URLs
 */

app.get('/', (req, res) => {
    // When someone visits the root URL (http://localhost:3000/), 
    // render the index.ejs template and send it as HTML to their browser
    res.render('index');
});

// ========== START THE SERVER ==========
/**
 * Start the server and make it listen for incoming connections
 */

const PORT = process.env.PORT || 3000;  // Use environment variable PORT if available, otherwise use 3000
server.listen(PORT, () => {
    // This message appears in the terminal when the server successfully starts
    console.log(`Server is running on http://localhost:${PORT}`);
});