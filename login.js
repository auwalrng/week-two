require("dotenv").config();  // Load environment variables from .env file

// login.js
const express = require("express");

// Create an Express application
const app = express();

// Middleware to parse JSON bodies
app.use(express.json());

// Basic route to test the server
app.get("/", (req, res) => res.send("Welcome to user API!"));

// User registration endpoint
app.post("/register", (req, res) => {
    // Extract user data from request body
  const { name, email } = req.body;
  // Simple validation
  if (!name || !email) return res.status(400).json({ error: "Name and email are required" });
  // In a real application, you would save the user to a database here
  // Respond with success message
  res.status(201).json({ message: `User registered successfully, ${name} (${email})` });
}); 

// User login endpoint
app.get("/user/:id", (req, res) => {
    // In a real application, you would retrieve the user from a database here
  res.json({id: req.params.id , name: "Sample User"});
});

// Search users endpoint
const PORT = process.env.PORT || 3000;
// Start the server
app.listen(PORT, () => {
    // Log a message to indicate the server is running
  console.log(`API live on port ${PORT}`);
});
