"use client";

import { motion } from "framer-motion";
import { StatCard } from "../components/StatCard";
import { Topbar } from "../components/Topbar";

export default function Page() {
  return (
    <>
      <Topbar />
      <main className="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <motion.div whileHover={{ scale: 1.02 }} transition={{ duration: 0.3 }}>
          <StatCard title="Pedidos em andamento" value="128" diff="+5%" />
        </motion.div>

        <motion.div whileHover={{ scale: 1.02 }} transition={{ duration: 0.3 }}>
          <StatCard title="Veículos ativos" value="42" diff="+2%" />
        </motion.div>

        <motion.div whileHover={{ scale: 1.02 }} transition={{ duration: 0.3 }}>
          <StatCard title="Entregas atrasadas" value="9" diff="-3%" />
        </motion.div>

        <motion.div whileHover={{ scale: 1.02 }} transition={{ duration: 0.3 }}>
          <StatCard title="Rotas otimizadas" value="76%" diff="+12%" />
        </motion.div>
      </main>
    </>
  );
}
