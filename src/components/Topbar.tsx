"use client";

import { motion } from "framer-motion";
import Link from "next/link";

export function Topbar() {
    return (
        <motion.header
            initial={{ y: -20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.4 }}
            className="flex justify-between items-center bg-white dark:bg-slate-800 shadow-md rounded-2xl px-6 py-4"
        >
            <h1 className="text-2xl font-semibold">Painel Cego - Logística</h1>

            <div className="flex items-center gap-3">
                <span className="relative flex h-3 w-3">
                    <span className="dot-pulse absolute inline-flex h-full w-full rounded-full bg-green-500 opacity-75"></span>
                </span>
                <span className="text-sm text-slate-500 dark:text-slate-300">
                    Sistema online
                </span>
            </div>
            <nav className="flex gap-4 text-sm">
                <Link href="/" className="hover:underline">Dashboard</Link>
                <Link href="/rupturas" className="hover:underline">Simular Ruptura</Link>
            </nav>
        </motion.header>
    );
}
