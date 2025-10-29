"use client";

import { useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

interface AlertToastProps {
  message: string;
  visible: boolean;
  onClose: () => void;
}

export function AlertToast({ message, visible, onClose }: AlertToastProps) {
  useEffect(() => {
    if (visible) {
      const timer = setTimeout(() => onClose(), 4000);
      return () => clearTimeout(timer);
    }
  }, [visible, onClose]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ y: -50, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: -50, opacity: 0 }}
          transition={{ duration: 0.4 }}
          className="fixed top-6 right-6 z-50 bg-red-500 text-white px-6 py-3 rounded-xl shadow-lg flex items-center gap-3"
        >
          <span>🚨</span>
          <p>{message}</p>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
