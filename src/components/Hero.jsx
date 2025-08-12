import React from "react";
import { motion } from "framer-motion";

export default function Hero() {
  return (
    <section className="min-h-[60vh] flex items-center bg-gradient-to-b from-white to-gray-50 dark:from-gray-900 dark:to-gray-800">
      <div className="container grid md:grid-cols-2 gap-8 items-center">
        <motion.div initial={{ x:-30, opacity:0 }} animate={{ x:0, opacity:1 }} transition={{ duration:0.6 }}>
          <h1 className="text-4xl md:text-5xl font-extrabold mb-4 text-gray-900 dark:text-white">
            Krystian Muszyński
          </h1>
          <p className="text-lg text-gray-700 dark:text-gray-300 mb-6">
            Frontend Developer in progress — focusing on <strong>React</strong> &amp; modern UI.
            I build responsive, animated user interfaces and enjoy crafting great UX.
          </p>
          <div className="flex gap-3">
            <a href="https://movie-app-gamma-sand.vercel.app/" target="_blank" className="px-4 py-2 bg-primary text-white rounded shadow hover:brightness-95">Live Demo — MovieApp</a>
            <a href="https://github.com/Vnill125" target="_blank" className="px-4 py-2 border rounded">GitHub</a>
          </div>
        </motion.div>

        <motion.div initial={{ x:30, opacity:0 }} animate={{ x:0, opacity:1 }} transition={{ duration:0.6 }}>
          <div className="bg-white dark:bg-gray-900 rounded-lg p-4 shadow-lg">
            <img src="/images/me.png" alt="Krystian" className="w-full h-auto rounded" />
          </div>
        </motion.div>
      </div>
    </section>
  );
}
