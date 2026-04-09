
import { useState } from "react";
import {
  Chart as ChartJS,
  BarElement,
  CategoryScale,
  LinearScale,
  Tooltip,
  Legend
} from "chart.js";
import { Bar } from "react-chartjs-2";

ChartJS.register(BarElement, CategoryScale, LinearScale, Tooltip, Legend);

export default function Home() {
  const [input, setInput] = useState("");
  const [result, setResult] = useState(null);

  const predict = async () => {
    const res = await fetch("/api/predict", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ input }),
    });

    const data = await res.json();
    setResult(data);
  };

  const chartData = {
    labels: result?.scores.map(item => item[0]) || [],
    datasets: [
      {
        label: "Category Scores",
        data: result?.scores.map(item => item[1]) || [],
      },
    ],
  };

  return (
    <div style={{ padding: 40, fontFamily: "Arial" }}>
      <h1>📊 Few-Shot AI Dashboard</h1>

      <input
        style={{ padding: 10, width: "300px" }}
        placeholder="Enter text..."
        onChange={(e) => setInput(e.target.value)}
      />

      <br /><br />

      <button onClick={predict}>Predict</button>

      {result && (
        <div style={{ marginTop: 30 }}>
          <h2>🎯 Prediction: {result.prediction}</h2>

          <div style={{ width: "500px" }}>
            <Bar data={chartData} />
          </div>

          <h3>📋 Detailed Scores:</h3>
          <ul>
            {result.scores.map((item, index) => (
              <li key={index}>
                {item[0]} : {item[1]}
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}
