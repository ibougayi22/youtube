require("dotenv").config()

const express = require("express");
const app = express();
const cors = require("cors");
const cookieParser = require("cookie-parser");
const path = require("path");

const router = require("C:/Users/ass85/Documents/learning/ytb/backend/router.js");

const frontendPath = path.join(__dirname, "../frontend/dist");

// ✅ CORS en premier
app.use(cors({
  origin: "http://localhost:5173",
  credentials: true
}));

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());

// fichiers statiques
app.use("/photos", express.static("C:/Users/ass85/Documents/learning/ytb/backend/photos"));
app.use(express.static(frontendPath));

// routes
app.use("/api", router);

// serveur
app.listen(process.env.port, () => {
  console.log("Server running");
});