import React from "react";
import { motion } from "framer-motion";
import { Code2, Palette, Rocket, Wrench } from "lucide-react";

const services = [
  {
    icon: <Code2 size={40} />,
    title: "Web Development",
    desc: "Responsive, high-performance websites using modern frameworks and clean code.",
  },
  {
    icon: <Palette size={40} />,
    title: "UI/UX Design",
    desc: "Intuitive interfaces with a focus on user experience and visual harmony.",
  },
  {
    icon: <Rocket size={40} />,
    title: "Brand Strategy",
    desc: "I help businesses define their digital identity through consistent, impactful design.",
  },
  {
    icon: <Wrench size={40} />,
    title: "Maintenance & Optimization",
    desc: "Performance audits, SEO, and code improvements for smooth user journeys.",
  },
];

const Services = () => {
  return (
    <section id="services">
      <h2 className="section-title">My Services</h2>
      <div className="container services-grid">
        {services.map((service, i) => (
          <motion.div
            className="glass-card service-card"
            key={i}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.15 }}
          >
            <div className="service-icon">{service.icon}</div>
            <h3>{service.title}</h3>
            <p>{service.desc}</p>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default Services;