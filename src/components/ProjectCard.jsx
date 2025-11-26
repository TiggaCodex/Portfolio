import React from "react";
import { motion } from "framer-motion";
import { ExternalLink, Github } from "lucide-react";
import { Link } from "react-router-dom";

const ProjectCard = ({ project, index }) => {
  return (
    <motion.div
      className="glass-card project-card"
      key={index}
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.15 }}
    >
      <h3>{project.title}</h3>
      <p>{project.desc}</p>
      <div className="tag-list">
        {project.tags.map((tag, idx) => (
          <span key={idx} className="tag">
            {tag}
          </span>
        ))}
      </div>
      <div className="project-links">
        <a href={project.live}>
          <ExternalLink size={18} /> Live
        </a>
        <a href={project.github}>
          <Github size={18} /> Code
        </a>
        <Link to={`/project/${project.slug}`} className="btn-secondary">
          View Details
        </Link>
      </div>
    </motion.div>
  );
};

export default ProjectCard;
