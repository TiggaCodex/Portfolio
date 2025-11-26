import React from "react";
import { motion } from "framer-motion";
import profile1 from "../assets/profile1.jpg"; 

const Hero = () => {
  return (
    <section id="home" className="hero-section">
      <div className="container hero-container">
        <motion.div
          className="hero-text"
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
        >
          <h2 className="hero-greet">👋 Hi, I’m</h2>
          <h1 className="hero-name">Saad Olayinka</h1>
          <p className="hero-role">Frontend Developer & UI/UX Designer</p>
          <p className="hero-desc">
            I create sleek, high-performing digital experiences with modern
            design principles and clean, efficient code.
          </p>
          <div className="hero-btns">
            <a href="#contact" className="btn-primary">Hire Me</a>
            <a href="/saad.docx" target="_blank" rel="noopener noreferrer" className="btn-secondary">View Resume</a>
            <a href="#portfolio" className="btn-secondary">My Work</a>
          </div>
        </motion.div>

        <motion.div
          className="hero-image-wrapper"
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.2, ease: "easeOut" }}
        >
          <motion.div
            className="image-glow"
            animate={{
              y: [0, -10, 0],
            }}
            transition={{
              duration: 6,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          >
            <img src={profile1} alt="Saad Olayinka" className="profile-image" />
          </motion.div>
        </motion.div>
      </div>

      <div className="bg-blur blur1"></div>
      <div className="bg-blur blur2"></div>
    </section>
  );
};

export default Hero;