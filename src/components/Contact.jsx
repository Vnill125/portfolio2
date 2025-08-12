import React from "react";
import { motion } from "framer-motion";

export default function Contact() {
  return (
    <section id="contact" className="py-16">
      <div className="container text-center">
        <motion.h3 initial={{ y:20, opacity:0 }} whileInView={{ y:0, opacity:1 }} className="text-2xl font-bold mb-3">Get in touch</motion.h3>
        <p className="text-gray-700 dark:text-gray-300 mb-6">Looking for a junior frontend role. Reach out for collaborations or job offers.</p>
        <div className="flex justify-center gap-3">
          <a href="mailto:kris125132@gmail.com" className="px-4 py-2 bg-primary text-white rounded">Email me</a>
          <a href="https://github.com/Vnill125" target="_blank" rel="noreferrer" className="px-4 py-2 border rounded">GitHub</a>
        </div>
      </div>
    </section>
  );
}
