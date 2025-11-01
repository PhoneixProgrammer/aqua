import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer } from "recharts";

export default function ChartCard({ income, setIncome }) {
  const data = [
    { month: "Jan", expenses: Math.round(income * 0.6) },
    { month: "Feb", expenses: Math.round(income * 0.58) },
    { month: "Mar", expenses: Math.round(income * 0.62) },
    { month: "Apr", expenses: Math.round(income * 0.55) },
  ];

  return (
    <div className="bg-white p-4 rounded-lg shadow">
      <div className="flex justify-between items-center mb-3">
        <h2 className="font-semibold">Projected Expenses</h2>
        <input
          type="number"
          value={income}
          onChange={(e) => setIncome(Number(e.target.value))}
          className="border p-1 rounded w-20"
        />
      </div>

      <div style={{ width: "100%", height: 260 }}>
        <ResponsiveContainer>
          <BarChart data={data}>
            <XAxis dataKey="month" />
            <YAxis />
            <Tooltip />
            <Bar dataKey="expenses" fill="#3b82f6" />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
