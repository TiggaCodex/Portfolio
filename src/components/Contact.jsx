import React from "react";
import { motion } from "framer-motion";
import { Mail, Phone, MapPin } from "lucide-react";

const Contact = () => {
  return (
    <section id="contact">
      <h2 className="section-title">Get In Touch</h2>
      <div className="container contact-container">
        <motion.div
          className="glass-card contact-info"
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
        >
          <h3>Let’s work together!</h3>
          <p>
            I’m available for freelance work, collaborations, or full-time roles.
            Drop me a message and I’ll respond promptly.
          </p>
          <ul>
            <li><Mail size={18}/> saadolayinkatajudeen@gmail.com</li>
            <li><Phone size={18}/> +234(0)8142696998, +234(0)8114965493 </li>
            <li><MapPin size={18}/>Ilorin, Kwara State, Nigeria</li>
          </ul>
        </motion.div>

        <motion.form
          className="glass-card contact-form"
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
        >
          <input type="text" placeholder="Your Name" required />
          <input type="email" placeholder="Your Email" required />
          <textarea placeholder="Your Message" required></textarea>
          <button className="btn-primary" type="submit">Send Message</button>
        </motion.form>
      </div>
    </section>
  );
};

export default Contact;