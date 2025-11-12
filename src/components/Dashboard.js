import React, { useEffect, useState } from "react";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  Legend
} from "recharts";
import { useNavigate } from "react-router-dom";
import "../style/Dashboard.css";

export default function Dashboard() {
  const [currentTab, setCurrentTab] = useState("ml");
  const [sensorData, setSensorData] = useState([]);
  const [predictedTemp, setPredictedTemp] = useState(null);

  const navigate = useNavigate();

  // Handle Logout
  const handleLogout = () => {
    localStorage.removeItem("userToken");
    navigate("/");
  };

  // Default/mock sensor data
  const defaultSensorData = Array.from({ length: 10 }, (_, i) => ({
    timestamp: new Date(Date.now() - i * 3600000).toISOString(),
    temperature: parseFloat((Math.random() * (38 - 33) + 33).toFixed(1)), // 33-38 °C
    doorStatus: Math.random() > 0.5 ? "open" : "closed",
  })).reverse();

  const fetchSensorData = async () => {
    try {
      const res = await fetch("https://coldstoragebackend.onrender.com/api/sensors/analysis");
      const data = await res.json();

      const fetchedData = data.sensorData && data.sensorData.length > 0
        ? data.sensorData
        : defaultSensorData;

      setSensorData(fetchedData);

      // Predicted temperature
      setPredictedTemp(data.predicted_temp || fetchedData[fetchedData.length - 1].temperature + 0.5);
    } catch (err) {
      console.error("Error fetching data, using default data", err);
      setSensorData(defaultSensorData);
      setPredictedTemp(defaultSensorData[defaultSensorData.length - 1].temperature + 0.5);
    }
  };

  useEffect(() => {
    fetchSensorData();

    // Auto-update every 30 seconds
    const interval = setInterval(fetchSensorData, 30000);
    return () => clearInterval(interval);
  }, []);

  const tempDistribution = [
    { name: 'Safe (33-34°C)', value: sensorData.filter(d => d.temperature < 35).length },
    { name: 'Warning (35-37°C)', value: sensorData.filter(d => d.temperature >= 35 && d.temperature <= 37).length },
    { name: 'Critical (38°C+)', value: sensorData.filter(d => d.temperature > 37).length }
  ];
  const COLORS = ['#10b981', '#f59e0b', '#ef4444'];

  return (
    <div className="dashboard-container">
      {/* ===== Navbar ===== */}
      <nav className="navbar">
        <div className="navbar-brand">
          <div className="navbar-icon">❄</div>
          <div className="navbar-title">
            <div className="title-main">FrostIQ</div>
          </div>
        </div>
        <div className="navbar-links">
          <button
            className={`nav-btn ${currentTab === "ml" ? "active" : ""}`}
            onClick={() => setCurrentTab("ml")}
          >
            📊 ML Analysis
          </button>
          <button
            className={`nav-btn ${currentTab === "reports" ? "active" : ""}`}
            onClick={() => setCurrentTab("reports")}
          >
            📈 Reports
          </button>
          <button className="logout-btn" onClick={handleLogout}>
            👤 Logout
          </button>
        </div>
      </nav>

      {/* ===== Page Content ===== */}
      <div className="dashboard-content">
        {/* === ML Analysis Tab === */}
        {currentTab === "ml" && (
          <div className="ml-tab">
            <h2>Machine Learning Analysis</h2>
            <p>Predicted Temperature: {predictedTemp ? predictedTemp.toFixed(1) : "--"}°C</p>

            <h3>Temperature Over Time</h3>
            {sensorData.length > 0 ? (
              <ResponsiveContainer width="100%" height={300}>
                <LineChart data={sensorData}>
                  <XAxis 
                    dataKey="timestamp" 
                    tickFormatter={(tick) => new Date(tick).toLocaleTimeString()} 
                  />
                  <YAxis 
                    domain={[30, 45]} 
                    tickCount={4} 
                  />
                  <CartesianGrid stroke="#ccc" />
                  <Tooltip 
                    labelFormatter={(label) => new Date(label).toLocaleString()} 
                  />
                  <Line type="monotone" dataKey="temperature" stroke="#8884d8" />
                </LineChart>
              </ResponsiveContainer>
            ) : (
              <p>No temperature data available</p>
            )}

            <h3>Temperature Distribution</h3>
            <ResponsiveContainer width="100%" height={250}>
              <PieChart>
                <Pie data={tempDistribution} dataKey="value" nameKey="name" cx="50%" cy="50%" outerRadius={80}>
                  {tempDistribution.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Legend />
              </PieChart>
            </ResponsiveContainer>
          </div>
        )}

        {/* === Reports Tab === */}
        {currentTab === "reports" && (
          <div className="reports-tab">
            <h2>All Sensor Readings</h2>
            {sensorData.length === 0 ? (
              <p>No data available.</p>
            ) : (
              <table className="reports-table">
                <thead>
                  <tr>
                    <th>Timestamp</th>
                    <th>Temperature (°C)</th>
                    <th>Door Status</th>
                  </tr>
                </thead>
                <tbody>
                  {sensorData.map((d, index) => (
                    <tr key={index}>
                      <td>{new Date(d.timestamp).toLocaleString()}</td>
                      <td>{d.temperature.toFixed(1)}</td>
                      <td>{d.doorStatus}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
