"use client";

import { Topbar } from "@/components/Topbar";
import { StatCard } from "@/components/StatCard";
import { WarehouseMap } from "@/components/WarehouseMap";
import { ActivityFeed } from "@/components/ActivityFeed";
import { motion } from "framer-motion";

export default function Page() {
  return (
    <div className="min-h-screen flex flex-col bg-slate-50 dark:bg-slate-900 p-6 space-y-6">
      <Topbar />

      <motion.div
        className="grid grid-cols-1 md:grid-cols-4 gap-6"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
      >
        <StatCard title="Pedidos em andamento" value="128" trend="+5%" color="blue" />
        <StatCard title="Veículos ativos" value="42" trend="+2%" color="green" />
        <StatCard title="Entregas atrasadas" value="9" trend="-3%" color="red" />
        <StatCard title="Rotas otimizadas" value="76%" trend="+12%" color="yellow" />
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-4">
        <motion.div
          initial={{ x: -30, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ duration: 0.4 }}
          className="md:col-span-2"
        >
          <WarehouseMap />
        </motion.div>

        <motion.div
          initial={{ x: 30, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ duration: 0.4 }}
        >
          <ActivityFeed />
        </motion.div>
      </div>
    </div>
  );
}
