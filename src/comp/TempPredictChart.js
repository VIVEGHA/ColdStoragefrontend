import React, { useState } from "react";
import axios from "axios";
import {
  LineChart, Line, CartesianGrid, XAxis, YAxis, Tooltip, ResponsiveContainer, Legend
} from "recharts";

export default function TempPredictChart() {
  const [doorOpenTime, setDoorOpenTime] = useState("");
  const [currentTemp, setCurrentTemp] = useState("");
  const [predictions, setPredictions] = useState([]);

  const handlePredict = async () => {
    try {
      const res = await axios.post("http://localhost:5000/api/sensors/predict", {
        door_open_time: parseFloat(doorOpenTime),
        current_temp: parseFloat(currentTemp),
      });

      const newPrediction = {
        time: `${doorOpenTime} min`,
        predicted_temp: res.data.predicted_temp,
      };

      setPredictions((prev) => [...prev, newPrediction]);
    } catch (error) {
      console.error("Prediction Error:", error);
    }
  };

  return (
    <div className="bg-white shadow-lg rounded-2xl p-6 w-full max-w-2xl mx-auto">
      <h2 className="text-xl font-semibold mb-4 text-center">🌡️ Temperature Prediction Dashboard</h2>

      <div className="flex flex-col md:flex-row gap-3 justify-center mb-5">
        <input
          type="number"
          placeholder="Door Open Time (minutes)"
          value={doorOpenTime}
          onChange={(e) => setDoorOpenTime(e.target.value)}
          className="border rounded-lg p-2 w-full md:w-1/2"
        />
        <input
          type="number"
          placeholder="Current Temp (°C)"
          value={currentTemp}
          onChange={(e) => setCurrentTemp(e.target.value)}
          className="border rounded-lg p-2 w-full md:w-1/2"
        />
      </div>

      <div className="flex justify-center">
        <button
          onClick={handlePredict}
          className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700"
        >
          Predict
        </button>
      </div>

      <div className="mt-8">
        {predictions.length > 0 ? (
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={predictions}>
              <Line type="monotone" dataKey="predicted_temp" stroke="#ff7300" strokeWidth={3} />
              <CartesianGrid stroke="#ccc" strokeDasharray="5 5" />
              <XAxis dataKey="time" label={{ value: "Door Open Duration", position: "insideBottom", offset: -5 }} />
              <YAxis label={{ value: "Temperature (°C)", angle: -90, position: "insideLeft" }} />
              <Tooltip />
              <Legend />
            </LineChart>
          </ResponsiveContainer>
        ) : (
          <p className="text-center text-gray-500 mt-4">No predictions yet — enter data above.</p>
        )}
      </div>
    </div>
  );
}
