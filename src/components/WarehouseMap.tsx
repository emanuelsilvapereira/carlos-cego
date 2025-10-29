"use client";

import { motion } from "framer-motion";

export function WarehouseMap() {
  return (
    <motion.div
      className="bg-white dark:bg-slate-800 rounded-2xl p-4 shadow-md h-[400px] flex items-center justify-center text-slate-400"
      whileHover={{ scale: 1.01 }}
    >
      <p>🗺️ Mapa da expedição (simulação visual)</p>
    </motion.div>
  );
}
