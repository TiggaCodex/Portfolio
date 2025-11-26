import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { projects } from '../data/projects';
import { ExternalLink, Github } from 'lucide-react';

const ProjectPage = () => {
  const { slug } = useParams();
  const project = projects.find(p => p.slug === slug);

  if (!project) {
    return <div>Project not found</div>;
  }

  return (
    <section id="project-page">
      <div className="container">
        <Link to="/#portfolio" className="btn-secondary">Back to Portfolio</Link>
        <div className="glass-card project-page-card">
          <h2>{project.title}</h2>
          <div className="tag-list">
            {project.tags.map((tag, idx) => (
              <span key={idx} className="tag">{tag}</span>
            ))}
          </div>
          <p>{project.details}</p>
          <div className="project-links">
            <a href={project.live}><ExternalLink size={18}/> Live</a>
            <a href={project.github}><Github size={18}/> Code</a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ProjectPage;
