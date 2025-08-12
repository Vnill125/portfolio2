import React from "react";
import { FaReact, FaJsSquare } from "react-icons/fa";
import { SiTailwindcss } from "react-icons/si";
import { motion } from "framer-motion";

export default function About() {
  return (
    <section id="about" className="py-16 bg-gray-50 dark:bg-gray-900">
      <div className="container grid md:grid-cols-2 gap-8 items-center">
        <motion.div initial={{ x:-10, opacity:0 }} whileInView={{ x:0, opacity:1 }}>
          <h3 className="text-2xl font-bold mb-4">About Me</h3>
          <p className="text-gray-700 dark:text-gray-300 mb-4">
            Hi! I'm <strong>Krystian</strong> — a self-taught Frontend Developer from Żory (near Katowice). I started learning programming in early 2023 and I'm focused on building interactive UIs with React and modern CSS. I'm currently leveling up my skills in JavaScript, React hooks, and animations.
          </p>
          <div className="flex gap-4">
            <div className="flex items-center gap-2"><FaReact className="text-3xl text-blue-500" /> <span>React</span></div>
            <div className="flex items-center gap-2"><FaJsSquare className="text-3xl text-yellow-400" /> <span>JavaScript</span></div>
            <div className="flex items-center gap-2"><SiTailwindcss className="text-3xl text-teal-400" /> <span>Tailwind</span></div>
          </div>
        </motion.div>
        <motion.img
          src="/images/me.png"
          alt="Krystian"
          className="w-64 h-64 object-cover rounded-2xl shadow-xl border-4 border-white dark:border-gray-800"
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5 }}
        />
      </div>
    </section>
  );
}
