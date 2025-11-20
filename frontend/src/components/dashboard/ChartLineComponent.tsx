import { useEffect, useState } from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend } from 'recharts';



export const ChartLineComponent = () => {
  
  const [lastPrices, setLastPrices] = useState([]);

  useEffect(() => {
    const fetchData = async () => {
    try {
      const response = await fetch("/api/analysis");
      const data = await response.json();
      const prices = data.list_price;
      console.log(prices)
      setLastPrices(prices)
      
    } catch (error) {
      console.error("Error fetching data:", error);
    }
  };

  fetchData();
  }, [])

  return (
    <div style={{ backgroundColor: "white", padding: "20px", borderRadius: "8px" }}>
      <LineChart
        width={1000}
        height={300}
        responsive
        data={lastPrices}
        margin={{
          top: 5,
          right: 0,
          left: 0,
          bottom: 5,
        }}
      >
        <CartesianGrid strokeDasharray="3 3" />
        <XAxis dataKey="name" />
        <YAxis width={100}  />
        <Tooltip />
        <Legend />
        <Line type="monotone" dataKey="value" stroke="#8884d8" activeDot={{ r: 8 }} />
      </LineChart>
    </div>   
  )
}

