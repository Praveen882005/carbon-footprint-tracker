import { useState } from "react";
import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer } from "recharts";

function App() {
  const [transport, setTransport] = useState("");
  const [electricity, setElectricity] = useState("");
  const [flights, setFlights] = useState("");
  const [result, setResult] = useState(null);

  const calculateFootprint = () => {
    const transportEmission = Number(transport) * 0.21;
    const electricityEmission = Number(electricity) * 0.5;
    const flightEmission = Number(flights) * 90;

    const total = transportEmission + electricityEmission + flightEmission;

    setResult({
      total,
      transportEmission,
      electricityEmission,
      flightEmission,
    });
  };

  const getScore = (total) => {
    if (total < 50) return "Excellent";
    if (total < 100) return "Good";
    if (total < 200) return "Average";
    return "Needs Improvement";
  };

  const chartData = result
    ? [
        {
          name: "Transport",
          value: result.transportEmission,
        },
        {
          name: "Electricity",
          value: result.electricityEmission,
        },
        {
          name: "Flights",
          value: result.flightEmission,
        },
      ]
    : [];

  const COLORS = ["#0088FE", "#00C49F", "#FF8042"];

  return (
    <div className="container">
      <h1>🌍 Carbon Footprint Tracker</h1>

      <div className="card">
        <h2>Enter Details</h2>

        <input
          type="number"
          placeholder="Travel Distance (KM)"
          value={transport}
          onChange={(e) => setTransport(e.target.value)}
        />

        <input
          type="number"
          placeholder="Electricity Usage (kWh)"
          value={electricity}
          onChange={(e) => setElectricity(e.target.value)}
        />

        <input
          type="number"
          placeholder="Flights Per Year"
          value={flights}
          onChange={(e) => setFlights(e.target.value)}
        />

        <button onClick={calculateFootprint}>Calculate Footprint</button>
      </div>

      {result && (
        <>
          <div className="card">
            <h2>Total Carbon Footprint</h2>

            <h1>
              {result.total.toFixed(2)}
              kg CO₂
            </h1>

            <h3>Score: {getScore(result.total)}</h3>
          </div>

          <div className="card">
            <h2>Emission Breakdown</h2>

            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie data={chartData} dataKey="value" outerRadius={100}>
                  {chartData.map((entry, index) => (
                    <Cell key={index} fill={COLORS[index]} />
                  ))}
                </Pie>

                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </div>

          <div className="card">
            <h2>Personalized Suggestions</h2>

            <ul>
              <li>Use public transport.</li>
              <li>Switch to LED bulbs.</li>
              <li>Reduce AC usage.</li>
              <li>Plant more trees.</li>
              <li>Use bicycles for short trips.</li>
            </ul>
          </div>
        </>
      )}
    </div>
  );
}

export default App;
