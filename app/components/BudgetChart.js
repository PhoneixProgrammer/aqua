"use client";
import { BarChart, Bar, XAxis, Tooltip, ResponsiveContainer } from "recharts";

const data = [
  { name: "Savings", value: 40 },
  { name: "Food", value: 35 },
  { name: "Leisure", value: 25 },
];

export default function BudgetChart() {
  return (
    <div className="h-24">
      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={data}>
          <XAxis dataKey="name" hide />
          <Tooltip />
          <Bar dataKey="value" fill="#60a5fa" radius={[10, 10, 0, 0]} />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}
