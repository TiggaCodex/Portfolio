import React from "react";
import { projects } from "../data/projects";
import ProjectCard from "./ProjectCard";

const Portfolio = () => {
  return (
    <section id="portfolio">
      <h2 className="section-title">My Projects</h2>
      <div className="container portfolio-grid">
        {projects.map((project, i) => (
          <ProjectCard project={project} key={i} />
        ))}
      </div>
    </section>
  );
};

export default Portfolio;