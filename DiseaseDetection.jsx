import React, { useState } from 'react';
import './DiseaseDetection.css';
const DiseaseDetection = () => {
  const [crop, setCrop] = useState('Rice');
  const [symptom, setSymptom] = useState('yellow_leaves');
  const [preview, setPreview] = useState(null);
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setPreview(URL.createObjectURL(file));
    }
  };

  const handleDetect = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const response = await fetch('http://localhost:5000/api/detect-disease', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ crop, symptom }),
      });

      const data = await response.json();
      setResult(data);
    } catch (error) {
      console.error("Error fetching disease data:", error);
      alert("unable to connect to backend server");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="disease-container">
      {/* Green Header Banner */}
      <div className="disease-banner">
        <h1>Disease Detection</h1>
        <p>Identify diseases and remedies using crop type, symptoms, and leaf images.</p>
      </div>

      <div className="disease-grid">
        {/* Left Side: Input Form */}
        <form onSubmit={handleDetect} className="disease-card">
          <div className="form-group">
            <label>1. Select Crop</label>
            <select
              value={crop}
              onChange={(e) => setCrop(e.target.value)}
              className="form-control"
            >
              <option value="rice">Paddy (Rice)</option>
              <option value="potato">Potato</option>
              <option value="tomato">Tomato</option>
              <option value="wheat">Wheat</option>
            </select>
          </div>

          <div className="form-group">
            <label>2. Select Leaf Symptom</label>
            <select
              value={symptom}
              onChange={(e) => setSymptom(e.target.value)}
              className="form-control"
            >
              <option value="yellow_leaves">Yellow Leaves</option>
              <option value="brown_spots">Brown Spots</option>
              <option value="black_spots">Black Spots or Rot</option>
              <option value="curled_leaves">Curled Leaves</option>
            </select>
          </div>

          <div className="form-group">
            <label>3. Infected Leaf Image (Optional)</label>
            <input
              type="file"
              accept="image/*"
              onChange={handleImageChange}
              className="form-control"
            />
            {preview && (
              <div className="image-preview">
                <img src={preview} alt="Leaf Preview" />
              </div>
            )}
          </div>

          <button type="submit" disabled={loading} className="detect-btn">
            {loading ? "Searching..." : "View Disease & Remedy"}
          </button>
        </form>

        {/* Right Side: Result Card */}
        <div className="disease-card result-card">
          <h2 className="result-title">Detection Result</h2>

          {result ? (
            <div>
              <div className="result-box-disease">
                <p className="tag">Possible Disease</p>
                <p className="value">{result.disease}</p>
              </div>

              <div className="result-box-remedy">
                <p className="tag">Remedy & Actions</p>
                <p className="value">{result.remedy}</p>
              </div>
            </div>
          ) : (
            <div className="result-placeholder">
              <p>Select a crop and symptom from the left and click the button.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  )};

export default DiseaseDetection;