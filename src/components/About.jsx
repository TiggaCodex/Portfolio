import React from "react";
import { motion } from "framer-motion";
import profile1 from "../assets/profile1.jpg";

const About = () => {
  return (
    <section id="about">
      <h2 className="section-title">About Me</h2>
      <div className="container about-container">
        <motion.div
          className="about-image-wrapper"
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
        >
          <img src={profile1} alt="Saad Olayinka" className="about-image" />
        </motion.div>

        <motion.div
          className="about-text glass-card"
          initial={{ opacity: 0, x: 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
        >
          <h3>Hello, I’m Saad 👋</h3>
          <p>
            I’m a passionate <strong>Frontend Developer</strong> and{" "}
            <strong>UI/UX Designer</strong> focused on creating seamless and
            visually engaging user experiences.
          </p>
          <p>
            My approach combines modern design thinking with performance-driven
            development, ensuring every project looks stunning and works fast.
          </p>
          <p>
            Beyond coding, I enjoy exploring new technologies, mentoring junior
            developers, and contributing to innovative projects that solve real
            problems.
          </p>
          <a href="#contact" className="btn-primary">Let’s Collaborate</a>
        </motion.div>
      </div>
    </section>
  );
};

export default About;