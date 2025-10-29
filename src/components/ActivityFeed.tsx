"use client";

import { motion } from "framer-motion";

const activities = [
  { id: 1, text: "Caminhão 23 saiu do centro de distribuição.", time: "Há 5 min" },
  { id: 2, text: "Pedido #441 entregue com sucesso.", time: "Há 12 min" },
  { id: 3, text: "Rota 12 em análise de tráfego intenso.", time: "Há 20 min" },
  { id: 4, text: "Alerta: atraso no setor 4 detectado.", time: "Há 35 min" },
];

export function ActivityFeed() {
  return (
    <motion.div
      className="bg-white dark:bg-slate-800 rounded-2xl p-4 shadow-md h-[400px] overflow-y-auto"
      whileHover={{ scale: 1.01 }}
    >
      <h2 className="text-lg font-semibold mb-3">Atividades Recentes</h2>
      <ul className="space-y-3">
        {activities.map((a) => (
          <motion.li
            key={a.id}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3 }}
            className="text-sm border-l-4 border-blue-500 pl-3"
          >
            <p>{a.text}</p>
            <span className="text-xs text-slate-500">{a.time}</span>
          </motion.li>
        ))}
      </ul>
    </motion.div>
  );
}
