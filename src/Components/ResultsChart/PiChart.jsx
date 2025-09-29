import React from "react";
import { Pie, PieChart } from "recharts";

const priceData = [
  {
    name: "Laptop",
    value: 1200,
  },
  {
    name: "Phone",
    value: 800,
  },
  {
    name: "Headphones",
    value: 150,
  },
  {
    name: "Smartwatch",
    value: 250,
  },
  {
    name: "Tablet",
    value: 600,
  },
];

{
  /* <PieChart width={730} height={250}>
  <Pie data={data01} dataKey="value" nameKey="name" cx="50%" cy="50%" outerRadius={50} fill="#8884d8" />
  
</PieChart> */
}

const PiChart = () => {
  return (
    <div>
      <PieChart width={700} height={300}>
        <Pie
          data={priceData}
          dataKey="value"
          nameKey="name"
          cx="50%"
          cy="50%"
          outerRadius={100}
          fill="#FCB53B"
        ></Pie>
      </PieChart>
    </div>
  );
};

export default PiChart;
