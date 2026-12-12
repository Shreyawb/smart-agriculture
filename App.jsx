import Settings from "./Settings.jsx";
import DiseaseDetection from "./DiseaseDetection.jsx";
import CropManagement from "./CropManagement.jsx";
import SoilMonitoring from "./SoilMonitoring.jsx";
import WeatherMonitoring from "./weathermonitoring";
import React, { useState,useEffect } from "react";
import "./App.css";


function App() {
const [crops, setCrops] = useState([]);
const [loading, setLoading] = useState(true);
const [newCrop, setNewCrop] = useState({
  name: "",
  season: "",
  area: "",
  growth: "",
  status: "Healthy"
});
const handleCropChange = (e) => {
  setNewCrop({
    ...newCrop,
    [e.target.name]: e.target.value
  });
};
const handleAddCrop = async (e) => {
  e.preventDefault();

  try {
    const response = await fetch(
      "http://localhost:5000/api/crops",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(newCrop),
      }
    );

    if (!response.ok) {
      throw new Error("Failed to add crop");
    }

    const result = await response.json();

    setCrops((prevCrops) => [...prevCrops, result]);

    setNewCrop({
      name: "",
      season: "",
      area: "",
      growth: "",
      status: "Healthy",
    });

    alert("Crop added successfully!");
  } catch (error) {
    console.error("Error adding crop:", error);
    alert("Failed to add crop");
  }
};

useEffect(() => {
   fetch("http://localhost:5000/api/crops")
    .then((response) => {
      if (!response.ok) {
        throw new Error("Failed to fetch crops");
      }

      return response.json();
    })
    .then((data) => {
      setCrops(data);
      setLoading(false);
    })
    .catch((error) => {
      console.error("Error fetching crops:", error);
      setLoading(false);
    });
}, []);
  const [active, setActive] = useState("Dashboard");

  const menuItems = [
    "Dashboard",
    "Weather Monitoring",
    "Soil Monitoring",
    
    "Crop Management",
    
    "Disease Detection",
    
    
    "Settings",
  ];

  return (
    <div className="app">

      {/* Sidebar */}

      <aside className="sidebar">

        <h2>🌱 SmartAgro</h2>

        <p className="menu-title">MAIN MENU</p>

        {menuItems.map((item) => (
          <div
            key={item}
            className={`menu-item ${
              active === item ? "active" : ""
            }`}
            onClick={() => setActive(item)}
          >
            {item}
          </div>
        ))}

        <div className="sidebar-bottom">
          <p>Smart Agriculture</p>
          <small>Management System</small>
        </div>

      </aside>


      {/* Main Content */}

      <main className="main">

        <header className="header">

          <div>
            <h2>{active}</h2>
            <p>Welcome to Smart Agriculture Management System</p>
          </div>

          <div className="profile">
            <span>🔔</span>
            <span>👤 Admin</span>
          </div>

        </header>


        {/* Dashboard Content */}

        {active === "Dashboard" ? (

          <>


            <div className="welcome">
              <h1>Welcome to Smart Agriculture 🌱</h1>
              <p>
                Monitor your farm and manage agricultural activities
                easily.
              </p>
            </div>


            {/* Statistics Cards */}

            <div className="cards">

              <div className="card">
                <h3>🌡️ Temperature</h3>
                <h1>28°C</h1>
                <p>Current Temperature</p>
              </div>

              <div className="card">
                <h3>💧 Soil Moisture</h3>
                <h1>65%</h1>
                <p>Soil Moisture Level</p>
              </div>

              <div className="card">
                <h3>🌿 Humidity</h3>
                <h1>72%</h1>
                <p>Air Humidity</p>
              </div>

              <div className="card">
                <h3>🌾 Total Crops</h3>
                <h1>12</h1>
                <p>Active Crops</p>
              </div>

            </div>


            {/* Monitoring Section */}

            <div className="section">

              <h2>Farm Monitoring</h2>

              <div className="monitor-grid">

                <div className="monitor-card">
                  <h3>🌱 Soil Health</h3>
                  <p>Soil pH Level</p>
                  <h2>6.5 pH</h2>
                  <span className="good">Healthy</span>
                </div>

                <div className="monitor-card">
                  <h3>💦 Irrigation Status</h3>
                  <p>Water System</p>
                  <h2>Active</h2>
                  <span className="good">System Running</span>
                </div>

                <div className="monitor-card">
                  <h3>🌤️ Weather</h3>
                  <p>Today's Weather</p>
                  <h2>Sunny</h2>
                  <span className="good">Good Condition</span>
                </div>

              </div>

            </div>


            {/* Crop Information */}

            <div className="section">

              <h2>Crop Information</h2>

              <table>

                <thead>
                  <tr>
                    <th>Crop Name</th>
                    <th>Area</th>
                    <th>Growth</th>
                    <th>Status</th>
                  </tr>
                </thead>
                <tbody>
  {loading ? (
    <tr>
      <td colSpan="4">Loading crops...</td>
    </tr>
  ) : crops.length === 0 ? (
    <tr>
      <td colSpan="4">No crops found</td>
    </tr>
  ) : (
    crops.map((crop) => (
      <tr key={crop.id}>
        <td>{crop.name}</td>
        <td>{crop.area}</td>
        <td>{crop.growth}</td>
        <td>{crop.status}</td>
      </tr>
    ))
  )}
</tbody>


                
              </table>

            </div>

          </>

        ): active === "Settings" ? (
          <Settings />
        ): active === "Disease Detection" ? (
          <DiseaseDetection />
        ): active === "Crop Management" ? (
          <CropManagement />
        )
        : active === "Weather Monitoring" ? (
          <WeatherMonitoring />
        ) : active === "Soil Monitoring" ? (
          <SoilMonitoring />
        ) : (
         

         <div className="welcome">
  <h1>{active}</h1>
  <p>
    {active} page will be developed here.
  </p>
</div>
        )}
        </main>
        </div>
        
          
          
 );

}

export default App;