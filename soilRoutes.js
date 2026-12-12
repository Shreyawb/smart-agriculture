const express = require("express");
const router = express.Router();

// Initial soil data
let soilData = [];

// Calculate soil health
function getSoilHealth(moisture, temperature) {
    if (
        moisture >= 40 &&
        moisture <= 70 &&
        temperature >= 15 &&
        temperature <= 35
    ) {
        return "Good";
    }

    if (
        moisture >= 25 &&
        moisture <= 80 &&
        temperature <= 40
    ) {
        return "Moderate";
    }

    return "Poor";
}

// GET: Get soil monitoring data
router.get("/", (req, res) => {
    if (soilData.length === 0) {
        return res.json({
            success: true,
            message: "Soil API is working",
            data: null
        });
    }

    const latest = soilData[soilData.length - 1];

    res.json({
        success: true,
        data: latest,
        history: soilData
    });
});

// POST: Add demo soil data
router.post("/demo", (req, res) => {
    const moisture = Math.floor(Math.random() * 51) + 30;
    const temperature = Math.floor(Math.random() * 16) + 20;

    const newData = {
        id: Date.now(),
        moisture: moisture,
        temperature: temperature,
        health: getSoilHealth(moisture, temperature),
        date: new Date()
    };

    soilData.push(newData);

    res.status(201).json({
        success: true,
        message: "Demo soil data added successfully",
        data: newData
    });
});

// POST: Add real sensor data
router.post("/", (req, res) => {
    const { moisture, temperature } = req.body;

    if (
        typeof moisture !== "number" ||
        typeof temperature !== "number" ||
        moisture < 0 ||
        moisture > 100
    ) {
        return res.status(400).json({
            success: false,
            message: "Invalid soil data"
        });
    }

    const newData = {
        id: Date.now(),
        moisture,
        temperature,
        health: getSoilHealth(moisture, temperature),
        date: new Date()
    };

    soilData.push(newData);

    res.status(201).json({
        success: true,
        message: "Soil data saved successfully",
        data: newData
    });
});

module.exports = router;