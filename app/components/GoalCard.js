import ProgressBar from "./ProgressBar";

export default function GoalCard() {
  const goals = [
    { name: "Calories", progress: 85 },
    { name: "Money", progress: 75 },
    { name: "Steps", progress: 54 },
  ];

  return (
    <section className="bg-white p-4 rounded-2xl shadow-sm mb-4">
      <h3 className="font-semibold text-gray-700 mb-3">My Goals for Today</h3>
      <div className="flex justify-between">
        {goals.map((goal) => (
          <div key={goal.name} className="text-center w-1/3">
            <p className="text-sm text-gray-500">{goal.name}</p>
            <p className="font-bold text-lg text-blue-600">{goal.progress}%</p>
            <ProgressBar progress={goal.progress} />
          </div>
        ))}
      </div>
    </section>
  );
}
