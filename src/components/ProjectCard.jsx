import React from "react";
import { motion } from "framer-motion";
import { FaExternalLinkAlt, FaGithub } from "react-icons/fa";

export default function ProjectCard({ p }) {
  return (
    <motion.article whileHover={{ scale: 1.02 }} className="bg-white dark:bg-gray-800 rounded-lg shadow-md overflow-hidden">
      <a href={p.live || p.repo} target="_blank" rel="noreferrer">
        <img src={p.img} alt={p.title} className="w-full h-44 object-cover" loading="lazy" />
      </a>
      <div className="p-4">
        <h3 className="font-semibold text-lg mb-2 text-gray-900 dark:text-white">{p.title}</h3>
        <p className="text-sm text-gray-600 dark:text-gray-300 mb-3">{p.desc}</p>
        <div className="flex flex-wrap gap-2 mb-3">
          {p.tech.map((t) => (
            <span key={t} className="text-xs px-2 py-1 bg-gray-100 dark:bg-gray-700 rounded text-gray-700 dark:text-gray-200">{t}</span>
          ))}
        </div>
        <div className="flex gap-3">
          {p.live && <a className="text-sm text-primary hover:underline flex items-center gap-2" href={p.live} target="_blank" rel="noreferrer"><FaExternalLinkAlt /> Live</a>}
          <a className="text-sm text-gray-500 hover:text-gray-900 dark:hover:text-white flex items-center gap-2" href={p.repo} target="_blank" rel="noreferrer"><FaGithub /> Code</a>
        </div>
      </div>
    </motion.article>
  );
}
