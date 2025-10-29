"use client";

import { useState } from "react";
import { AlertToast } from "@/components/AlertToast";
import { RupturaPanel } from "@/components/RupturaPanel";
import { Topbar } from "@/components/Topbar";
import { motion } from "framer-motion";

export default function RupturasPage() {
  const [showToast, setShowToast] = useState(false);
  const [showPanel, setShowPanel] = useState(false);

  const triggerAlert = () => {
    setShowToast(true);
    setTimeout(() => {
      setShowPanel(true);
    }, 1500);
  };

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 dark:bg-slate-900 p-6 space-y-6">
      <Topbar />

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="flex flex-col items-center justify-center flex-grow"
      >
        <h1 className="text-2xl font-semibold mb-4">
          Simulador de Ruptura
        </h1>

        <p className="text-slate-500 dark:text-slate-400 mb-8 text-center max-w-md">
          Clique no botão abaixo para simular uma ruptura em tempo real, e veja como Carlos seria alertado instantaneamente.
        </p>

        <button
          onClick={triggerAlert}
          className="px-6 py-3 bg-red-600 hover:bg-red-700 text-white rounded-xl shadow-md transition-all"
        >
          🚨 Simular Ruptura
        </button>
      </motion.div>

      <AlertToast
        message="Ruptura detectada no Pedido #1054!"
        visible={showToast}
        onClose={() => setShowToast(false)}
      />

      <RupturaPanel
        visible={showPanel}
        onClose={() => setShowPanel(false)}
      />
    </div>
  );
}
