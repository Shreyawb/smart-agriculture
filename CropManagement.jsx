import React, { useEffect, useState } from "react";
import "./CropManagement.css";

const API_URL = "http://localhost:5000/api/crops";

function CropManagement() {
  const [crops, setCrops] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const [formData, setFormData] = useState({
    name: "",
    season: "",
    area: "",
    growth: "",
    status: "Growing"
  });

  // Fetch crops from backend
  const fetchCrops = async () => {
    try {
      setLoading(true);
      setError("");

      const response = await fetch(API_URL);

      if (!response.ok) {

        throw new Error("Failed to fetch crops");
      }

      const result = await response.json();

      setCrops(
        Array.isArray(result)
          ? result
          : Array.isArray(result.data)
          ? result.data
          : []
      );
    } catch (err) {
      setError("Backend connection failed. Please check server.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchCrops();
  }, []);

  // Handle input changes
  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  // Add new crop
  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!formData.name || !formData.season ||
        !formData.area || !formData.growth) {
      alert("Please fill in all fields");
      return;
    }

    try {
      const response = await fetch(API_URL, {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          ...formData,
          area: formData.area
        })
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.message || "Could not add crop");
      }

      alert("Crop added successfully!");

      setFormData({
        name: "",
        season: "",
        area: "",
        growth: "",
        status: "Growing"
      });

      setShowForm(false);
      fetchCrops();

    } catch (err) {
      alert(err.message || "Something went wrong");
    }
  };

  // Summary calculations
  const totalCrops = crops.length;

  const growingCrops = crops.filter(
    crop => crop.status === "Growing"
  ).length;

  const readyCrops = crops.filter(
    crop => crop.status === "Ready to Harvest"
  ).length;

  const harvestedCrops = crops.filter(
    crop => crop.status === "Harvested"
  ).length;

  return (
    <div className="crop-page">

      <div className="crop-header">
        <div>
          <h1>Crop Management</h1>
          <p>Manage and monitor all your crops easily.</p>
        </div>

        <button
          className="add-crop-btn"
          onClick={() => setShowForm(!showForm)}
        >
          + Add New Crop
        </button>
      </div>

      {/* Summary Cards */}
      <div className="crop-summary">

        <div className="summary-card">
          <h3>Total Crops</h3>
          <h2>{totalCrops}</h2>
          <span>All registered crops</span>
        </div>

        <div className="summary-card">
          <h3>Growing</h3>
          <h2>{growingCrops}</h2>
          <span>Currently growing</span>
        </div>

        <div className="summary-card">
          <h3>Ready to Harvest</h3>
          <h2>{readyCrops}</h2>
          <span>Ready for collection</span>
        </div>

        <div className="summary-card">
          <h3>Harvested</h3>
          <h2>{harvestedCrops}</h2>
          <span>Successfully harvested</span>
        </div>

      </div>

      {/* Add Crop Form */}
      {showForm && (
        <div className="crop-form-container">

          <h2>Add New Crop</h2>

          <form onSubmit={handleSubmit}>

            <div className="form-grid">

              <div className="form-group">
                <label>Crop Name</label>
                <input
                  type="text"
                  name="name"
                  placeholder="Enter crop name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="form-group">
                <label>Season</label>
                <select
                  name="season"
                  value={formData.season}
                  onChange={handleChange}
                  required
                >
                  <option value="">Select Season</option>
                  <option value="Summer">Summer</option>
                  <option value="Winter">Winter</option>
                  <option value="Rainy">Rainy</option>
                </select>
              </div>

              <div className="form-group">
                <label>Land Area</label>
                <input
                  type="text"
                  name="area"
                  placeholder="Example: 2 Acres"
                  value={formData.area}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="form-group">
                <label>Growth Stage</label>
                <select
                  name="growth"
                  value={formData.growth}
                  onChange={handleChange}
                  required
                >
                  <option value="">Select Growth Stage</option>
                  <option value="Seedling">Seedling</option>
                  <option value="Vegetative">Vegetative</option>
                  <option value="Flowering">Flowering</option>
                  <option value="Maturity">Maturity</option>
                  <option value="Harvesting">Harvesting</option>
                </select>
              </div>

              <div className="form-group">
                <label>Crop Status</label>
                <select
                  name="status"
                  value={formData.status}
                  onChange={handleChange}
                >
                  <option value="Growing">Growing</option>
                  <option value="Ready to Harvest">
                    Ready to Harvest
                  </option>
                  <option value="Harvested">Harvested</option>
                </select>
              </div>

            </div>

            <div className="form-buttons">
              <button type="submit" className="save-btn">
                Save Crop
              </button>

              <button
                type="button"
                className="cancel-btn"
                onClick={() => setShowForm(false)}
              >
                Cancel
              </button>
            </div>

          </form>
        </div>
      )}

      {/* My Crops Table */}
      <div className="crop-table-container">

        <div className="table-header">
          <h2>My Crops</h2>

          <button onClick={fetchCrops} className="refresh-btn">
            ↻ Refresh
          </button>
        </div>

        {error && <p className="error-message">{error}</p>}

        {loading ? (
          <p>Loading crops...</p>
        ) : (
          <div className="table-responsive">
            <table className="crop-table">

              <thead>
                <tr>
                  <th>Crop Name</th>
                  <th>Season</th>
                  <th>Land Area</th>
                  <th>Growth Stage</th>
                  <th>Status</th>
                </tr>
              </thead>

              <tbody>
                {crops.length > 0 ? (
                  crops.map((crop, index) => (
                    <tr key={crop.id || index}>
                      <td>{crop.name}</td>
                      <td>{crop.season}</td>
                      <td>{crop.area}</td>
                      <td>{crop.growth}</td>
                      <td>
                        <span className="crop-status">
                          {crop.status}
                        </span>
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan="5" className="empty-message">
                      No crops added yet. Add your first crop!
                    </td>
                  </tr>
                )}
              </tbody>

            </table>
          </div>
        )}

      </div>

    </div>
  );
}

export default CropManagement;