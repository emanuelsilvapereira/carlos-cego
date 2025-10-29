"use client";

import { motion } from "framer-motion";

interface StatCardProps {
  title: string;
  value: string;
  trend: string;
  color: "blue" | "green" | "red" | "yellow";
}

export function StatCard({ title, value, trend, color }: StatCardProps) {
  const colorMap: Record<string, string> = {
    blue: "text-blue-500",
    green: "text-green-500",
    red: "text-red-500",
    yellow: "text-yellow-500",
  };

  return (
    <motion.div
      className="p-4 rounded-2xl shadow-md bg-white dark:bg-slate-800 fade-in-up"
      whileHover={{ scale: 1.03 }}
    >
      <h3 className="text-sm text-slate-500 mb-1">{title}</h3>
      <p className="text-2xl font-semibold">{value}</p>
      <span className={`text-sm ${colorMap[color]}`}>{trend}</span>
    </motion.div>
  );
}
