"use client";
import ProgressBar from "../app/components/ProgressBar";
import GoalCard from "../app/components/GoalCard";
import TipCard from "../app/components/TipCard"
import BudgetChart from "../app/components/BudgetChart";
import Link from "next/link";

export default function Home() {
  return (
    <main className="bg-gray-50 min-h-screen px-4 py-6 max-w-sm mx-auto">
      {/* Header */}
      <div className="flex justify-between items-center mb-4">
        <p className="text-sm font-semibold text-gray-500">70% goal reached</p>
        <button className="p-2 rounded-full bg-gray-200">
          <span className="material-icons">mic</span>
        </button>
      </div>

      {/* Monthly Budget */}
      <section className="bg-white p-4 rounded-2xl shadow-sm mb-4">
        <h2 className="font-semibold text-gray-700 mb-1">This Month’s Budget</h2>
        <p className="text-gray-500 text-sm mb-2">$1,576 / $2,000</p>
        <BudgetChart />
      </section>

      {/* Study Tip */}
      <section className="bg-white p-4 rounded-2xl shadow-sm mb-4">
        <p className="text-sm text-gray-600">
          12% less study time today 📘
        </p>
        <p className="text-xs text-gray-500 mt-1">
          Stay focused! The ABC Certification is an important milestone for your career.
        </p>
      </section>

      {/* Goals */}
      <GoalCard />

      {/* Quick Quiz / Tip */}
      <div className="grid grid-cols-2 gap-3 mt-4">
        <TipCard title="Today’s 10-sec Quiz!" action="Get rewarded 💰" />
        <TipCard title="Today’s Tip" action="Save on transport 🚗" />
      </div>

      {/* Savings */}
      <section className="bg-white p-4 rounded-2xl shadow-sm mt-4">
        <p className="text-sm font-medium text-gray-600">This month’s savings goal</p>
        <ProgressBar progress={68} />
        <p className="text-xs text-gray-500 mt-1">+ $300 from last month 💸</p>
      </section>

      {/* Chatbot Button */}
      <Link href="/chat">
        <button className="mt-6 w-full bg-blue-600 text-white py-3 rounded-xl font-semibold shadow-md">
          Open Aqua Chat 💬
        </button>
      </Link>
    </main>
  );
}
