"use client";

import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
} from "recharts";

import chartData from "@/json/chartData.json";

// #endregion
const StackedBarChart = () => {
  return (
    <BarChart
      style={{
        width: "100%",
        maxHeight: "400px",
        aspectRatio: 1.618,
      }}
      responsive
      data={chartData}
      margin={{
        top: 30,
        right: 0,
        left: 0,
        bottom: 5,
      }}
    >
      <CartesianGrid strokeDasharray="8" vertical={false} />
      <XAxis dataKey="name" axisLine={false} />
      <YAxis width="auto" axisLine={false} />
      <Tooltip />
      <Legend />
      <Bar dataKey="pv" stackId="a" fill="#873028" barSize={50} />
      <Bar dataKey="uv" stackId="a" fill="#c63229" barSize={50} />
      <Bar dataKey="amt" stackId="a" fill="#f47373" barSize={50} />
    </BarChart>
  );
};

export default StackedBarChart;
