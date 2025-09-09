export default function Badge({ children }) {
  const colors = {
    New: "bg-gray-100 text-gray-700",
    Contacted: "bg-blue-100 text-blue-700",
    Qualified: "bg-purple-100 text-purple-700",
    Won: "bg-green-100 text-green-700",
    Lost: "bg-red-100 text-red-700"
  };
  const cls = colors[children] || "bg-gray-100 text-gray-700";
  return <span className={`px-2 py-1 rounded text-xs font-medium ${cls}`}>{children}</span>;
}
