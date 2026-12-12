import { useEffect, useState } from "react";
import "./SoilMonitoring.css";

export default function SoilMonitoring() {
  const [soil, setSoil] = useState(null);
  const [loading, setLoading] = useState(true);

  const fetchSoil = async () => {
    try {
      const res = await fetch("http://localhost:5000/api/soil");
      const data = await res.json();
      setSoil(data);
    } catch (error) {
      console.log(error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchSoil();
  }, []);

  const addDemoData = async () => {
    try {
      await fetch("http://localhost:5000/api/soil", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          moisture: 55,
          temperature: 28
        })
      });

      fetchSoil();
    } catch (error) {
      console.log(error);
    }
  };

  if (loading) return <p>Loading soil data...</p>;

  return (
    <div className="soil-page">
      <h2>Soil Monitoring</h2>
      <p>Monitor your soil condition</p>

      <div className="soil-cards">
        <div className="soil-card">
          <h3>Soil Moisture</h3>
          <h1>{soil?.moisture ?? "--"}%</h1>
          <p>Moisture Level</p>
        </div>

        <div className="soil-card">
          <h3>Soil Temperature</h3>
          <h1>{soil?.temperature ?? "--"}°C</h1>
          <p>Current Temperature</p>
        </div>

        <div className="soil-card">
          <h3>Soil Health</h3>
          <h1>{soil?.health ?? "No Data"}</h1>
          <p>Overall Condition</p>
        </div>
      </div>

      <button onClick={addDemoData}>
        Add Demo Soil Data
      </button>

      <button onClick={fetchSoil}>
        Refresh Data
      </button>
    </div>
  );
}
