
const express = require("express");
const cors = require("cors");

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Home API
app.get("/", (req, res) => {
  res.send("Backend Server is Running!");
});

// GET API
app.get("/api", (req, res) => {
  res.json({
    message: "Hello from Backend!",
    status: "Success"
  });
});


app.post("/api/signup", (req, res) => {

  const { name, email, password } = req.body;

  if (!name || !email || !password) {
    return res.status(400).json
    ({
      message: "All fields are required",
      status: "Failed"
    });
  }

  console.log("Signup Name:", name);
  console.log("Signup Email:", email);
  console.log("Signup password", password);

  // Don't print real passwords in terminal

  res.status(201).json({
    message: "Signup data received successfully!",
    status: "Success",
    name: name,
    email: email,
    password:password
  });

});


// POST Login API
app.post("/api/login", (req, res) => {

  const { email, password } = req.body;

  // Check empty fields
  if (!email || !password) {
    return res.status(400).json({
      message: "Email and password are required",
      status: "Failed"
    });
  }

  console.log("Login Email:", email);
  console.log("Login password:", password);

  res.status(200).json({
    message: "Login data received successfully!",
    status: "Success",
    email: email
    
  });

});

// Start Server
app.listen(5000, () => {
  console.log("Server started on port 5000");
});
