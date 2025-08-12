import React from "react";
import projects from "../data/projects";
import ProjectCard from "./ProjectCard";
import { motion } from "framer-motion";

export default function Projects() {
  return (
    <section id="work" className="py-16">
      <div className="container">
        <motion.h2 initial={{ y:20, opacity:0 }} whileInView={{ y:0, opacity:1 }} className="text-3xl font-bold mb-6">My Projects</motion.h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((p) => (
            <ProjectCard key={p.id} p={p} />
          ))}
        </div>
      </div>
    </section>
  );
}
