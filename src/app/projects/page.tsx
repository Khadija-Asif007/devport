"use client";
import { motion } from "framer-motion";
import ProjectCard from "../../components/projectcard";

const projects = [
  { title: "Portfolio Website", desc: "A personal portfolio built with Next.js", img: "/n.jpg" },
  { title: "E-commerce App", desc: "Full-stack online store with cart & checkout", img: "/s.jpg" },
  { title: "Blog Platform", desc: "Minimal blogging app with Markdown support", img: "/m.jpg" },
];

export default function Projects() {
  return (
    <div>
      <h2 className="text-3xl font-semibold mb-8 text-center">My Projects</h2>
      <div className="grid md:grid-cols-3 gap-8">
        {projects.map((p, i) => (
          <motion.div key={i} initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.2 }}>
            <ProjectCard title={p.title} desc={p.desc} img={p.img} />
          </motion.div>
        ))}
      </div>
    </div>
  );
}
