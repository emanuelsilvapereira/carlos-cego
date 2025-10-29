"use client";

import { motion, AnimatePresence } from "framer-motion";

interface RupturaPanelProps {
  visible: boolean;
  onClose: () => void;
}

export function RupturaPanel({ visible, onClose }: RupturaPanelProps) {
  return (
    <AnimatePresence>
      {visible && (
        <>
          <motion.div
            className="fixed inset-0 bg-black/40 z-40"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
          />

          <motion.div
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", stiffness: 200, damping: 25 }}
            className="fixed right-0 top-0 h-full w-[400px] bg-white dark:bg-slate-800 shadow-2xl z-50 p-6 flex flex-col justify-between"
          >
            <div>
              <h2 className="text-xl font-semibold mb-2">🚨 Ruptura detectada</h2>
              <p className="text-sm text-slate-500 mb-4">
                O funcionário <strong>Marcos</strong> reportou uma ruptura no item{" "}
                <strong>#1054</strong> no setor <strong>Estoque A3</strong>.
              </p>

              <div className="space-y-3">
                <div className="bg-slate-100 dark:bg-slate-700 rounded-lg p-3">
                  <p className="text-sm">Produto: HD Externo 1TB</p>
                  <p className="text-sm text-slate-400">Local: Corredor 4 - Prateleira 12</p>
                </div>

                <div className="bg-slate-100 dark:bg-slate-700 rounded-lg p-3">
                  <p className="text-sm">Status: <span className="text-red-500 font-medium">Não localizado</span></p>
                  <p className="text-sm text-slate-400">Última verificação: há 3 minutos</p>
                </div>
              </div>
            </div>

            <div className="flex justify-end gap-3 mt-6">
              <button
                onClick={onClose}
                className="px-4 py-2 bg-slate-200 dark:bg-slate-700 rounded-lg hover:bg-slate-300 dark:hover:bg-slate-600 transition-all"
              >
                Fechar
              </button>
              <button
                className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg transition-all"
              >
                Acionar reposição
              </button>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
