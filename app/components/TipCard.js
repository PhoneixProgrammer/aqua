export default function TipCard({ title, action }) {
  return (
    <div className="bg-white p-4 rounded-2xl shadow-sm text-center">
      <p className="text-sm font-medium text-gray-600 mb-2">{title}</p>
      <button className="text-xs text-blue-600 font-semibold">{action}</button>
    </div>
  );
}
