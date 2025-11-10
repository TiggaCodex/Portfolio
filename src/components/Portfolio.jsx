import React from "react";
import { motion } from "framer-motion";
import { ExternalLink, Github } from "lucide-react";

const projects = [
  {
    title: "Task Manager App",
    desc: "A clean productivity app for tracking and managing daily tasks efficiently.",
    tags: ["React", "Firebase", "Framer Motion"],
    live: "#",
    github: "#",
  },
  {
    title: "SwiftDrop",
    desc: "Modern Delivery and logistic web application that allows users to track their Deliveries seamleslly",
    tags: ["React", "Tailwind", "Javascript", "CSS"],
    live: "https://swifdrop.netlify.app/",
    github: "https://github.com/TiggaCodex/Swiftdropcollab",
  },
  {
    title: "Portfolio Website",
    desc: "Personal portfolio showcasing modern web design and animations.",
    tags: ["Vite", "PostCSS", "EmailJS"],
    live: "https://portfolio-eta-flax-87.vercel.app/",
    github: "https://github.com/TiggaCodex/Portfolio",
  },
];

const Portfolio = () => {
  return (
    <section id="portfolio">
      <h2 className="section-title">My Projects</h2>
      <div className="container portfolio-grid">
        {projects.map((project, i) => (
          <motion.div
            className="glass-card project-card"
            key={i}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.15 }}
          >
            <h3>{project.title}</h3>
            <p>{project.desc}</p>
            <div className="tag-list">
              {project.tags.map((tag, idx) => (
                <span key={idx} className="tag">{tag}</span>
              ))}
            </div>
            <div className="project-links">
              <a href={project.live}><ExternalLink size={18}/> Live</a>
              <a href={project.github}><Github size={18}/> Code</a>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default Portfolio;