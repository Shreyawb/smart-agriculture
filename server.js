const express = require("express");
const cors = require("cors");
require("dotenv").config();
const soilRoutes = require("./soilRoutes");
const app = express();

app.use(cors());
app.use(express.json());
app.use("/api/soil", soilRoutes);
// Home Route

let crops = [ 
 {
    id: 1,
    name: "Rice",
    season: "Summer",
    area: "2 Acres",
    growth: "75%",
    status: "Healthy"
  },
  {
    id: 2,
    name: "Wheat",
    season: "Winter",
    area: "1 Acre",
    growth: "60%",
    status: "Healthy"
  },
  {
    id: 3,
    name: "Potato",
    season: "Winter",
    area: "1.5 Acres",
    growth: "45%",
    status: "Growing"
  }
];app.get("/", (req, res) => {
    res.send("Smart Agriculture Backend is Running");
});
app.get("/api/crops", (req, res) => {
    res.json(crops);
});

app.post("/api/crops", (req, res) => {
    const crop = req.body;

     const newCrop = {
    id: Date.now(),
    name: crop.name,
    season: crop.season,
    area: crop.area,
    growth: crop.growth,
    status: crop.status
  };

  crops.push(newCrop);

  res.status(201).json({
    message: "Crop added successfully",
    data: newCrop
  });
});

// Server Start
const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT} `);
});
const diseaseDatabase = [
  {
    id: 1,
    crop: "Rice",
    symptom: "yellow_leaves",
    disease: "Bacterial Leaf Blight (পাতা পোড়া রোগ)",
    remedy: "জমির পানি শুকিয়ে ফেলুন এবং পরিমিত পটাশ সার ব্যবহার করুন।"
  },
  {
    id: 2,
    crop: "Rice",
    symptom: "brown_spots",
    disease: "Rice Blast (ধানের ব্লাস্ট রোগ)",
    remedy: "ট্রাইসাইক্লাজল (Tricyclazole) গ্রুপের ছত্রাকনাশক অনুমোদিত মাত্রায় স্প্রে করুন।"
  },
  {
    id: 3,
    crop: "Potato",
    symptom: "black_spots",
    disease: "Late Blight (আলুর নাবি ধসা রোগ)",
    remedy: "ম্যানকোজেব বা মেটালাক্সিল জাতীয় ছত্রাকনাশক ৭ দিন পরপর স্প্রে করুন।"
  },
  {
    id: 4,
    crop: "Potato",
    symptom: "curled_leaves",
    disease: "Potato Leafroll Virus (পাতা মোড়ানো ভাইরাস)",
    remedy: "আক্রান্ত গাছ তুলে ধ্বংস করুন এবং জাব পোকা দমনে ইমিডাক্লোপ্রিড স্প্রে করুন।"
  },
  {
    id: 5,
    crop: "Tomato",
    symptom: "yellow_leaves",
    disease: "Fusarium Wilt (ঢলে পড়া রোগ)",
    remedy: "আক্রান্ত গাছ তুলে ফেলুন এবং মাটিতে ট্রাইকোডার্মা জৈব ছত্রাকনাশক প্রয়োগ করুন।"
  },
  {
    id: 6,
    crop: "Tomato",
    symptom: "brown_spots",
    disease: "Early Blight (আগাম ধসা রোগ)",
    remedy: "ক্লোরোথালোনিল বা ম্যানকোজেব গ্রুপের ছত্রাকনাশক স্প্রে করুন।"
  }
];
app.post('/api/detect-disease', (req, res) => {
  const { crop, symptom } = req.body;

  
  const matchedDisease = diseaseDatabase.find(
    (item) => item.crop === crop && item.symptom === symptom
  );

  if (matchedDisease) {
    res.json({
      success: true,
      disease: matchedDisease.disease,
      remedy: matchedDisease.remedy
    });
  } else {
    res.json({
      success: true,
      disease: "সাধারণ পুষ্টিহীনতা বা অজানা রোগ",
      remedy: "জমিতে সুষম সার প্রয়োগ করুন এবং নিকটস্থ কৃষি অফিসারের পরামর্শ নিন।"
    });
  }
});
