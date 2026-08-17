import React, { useState } from "react";

function TemperatureConverter() {

    const [temperature, setTemperature] = useState("");
    const [unit, setUnit] = useState("C");
    const [result, setResult] = useState("");

    const convertTemperature = () => {
        if (temperature === "") {
            setResult("Please enter a temperature.");
            return;
        }
        const value = Number(temperature);
        if (unit === "C") {
            const fahrenheit = (value * 9) / 5 + 32;
            setResult(`${value}°C = ${fahrenheit.toFixed(2)}°F`);
        } else {
            const celsius = ((value - 32) * 5) / 9;
            setResult(`${value}°F = ${celsius.toFixed(2)}°C`);
        }
    };

    const clearConverter = () => {
        setTemperature("");
        setUnit("C");
        setResult("");
    };
    return (
        <div>
            <div>
                <h1>Temperature Converter</h1>
                <label>Enter Temperature</label>
                <input type="number" value={temperature} onChange={(e) => setTemperature(e.target.value)} placeholder="Enter temperature"/>
                <label>Select Unit</label>
                <select value={unit} onChange={(e) => setUnit(e.target.value)}>
                    <option value="C">Celsius (°C)</option>
                    <option value="F">Fahrenheit (°F)</option>
                </select>  

                <div>
                    <button onClick={convertTemperature}>Convert</button>
                    <button onClick={clearConverter}>Clear</button>
                </div>
                {result && (
                    <div>
                        <p>{result}</p>
                    </div>
                )}
            </div>
         </div>
    );
}
export default TemperatureConverter; 
