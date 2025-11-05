interface StatCardProps {
  title: string;
  value: string;
  diff: string;
}

export const StatCard = ({ title, value, diff }: StatCardProps) => {
  const isPositive = diff.startsWith("+");

  return (
    <div className="card">
      <h3 className="text-lg font-semibold mb-2 text-gray-300">{title}</h3>
      <p className="stat-value text-white">{value}</p>
      <p className={`stat-diff ${isPositive ? "text-green-400" : "text-red-400"}`}>
        {diff}
      </p>
    </div>
  );
};
