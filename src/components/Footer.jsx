import React from "react";
import {
  Facebook,
  Linkedin,
  Github,
  Mail,
  Phone,
  MapPin,
  MessageCircle,
  ArrowUp
} from "lucide-react";

const Footer = () => {
  // Scroll to top function
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="footer-section">

      {/* Background blur blobs (same style as hero) */}
      <div className="footer-blur blur1"></div>
      <div className="footer-blur blur2"></div>

      <div className="container footer-container glass-card">
        
        {/* Brand + description */}
        <div className="footer-left">
          <h2 className="footer-logo">Saad Olayinka</h2>
          <p className="footer-desc">
            Crafting beautiful, meaningful, and high-performance digital 
            experiences through modern design and clean engineering.
          </p>

          <ul className="footer-contact">
            <li><Mail size={18}/> saad@example.com</li>
            <li><Phone size={18}/> +234 800 000 0000</li>
            <li><MapPin size={18}/> Kwara, Nigeria</li>
          </ul>
        </div>

        {/* Socials */}
        <div className="footer-right">
          <h3>Connect with me</h3>

          <div className="social-icons">

            <a href="https://wa.me/2348142696998" target="_blank" className="social-icon whatsapp">
              <MessageCircle size={20}/>
            </a>

            <a href="https://www.facebook.com/share/15twjyNf1A/" target="_blank" className="social-icon facebook">
              <Facebook size={20}/>
            </a>

            <a href="https://ng.linkedin.com/in/saad-olayinka-tajudeen-6372a9257" target="_blank" className="social-icon linkedin">
              <Linkedin size={20}/>
            </a>

            <a href="https://github.com/TiggaCodex" target="_blank" className="social-icon github">
              <Github size={20}/>
            </a>
          </div>
        </div>
      </div>

      {/* Bottom text */}
      <div className="footer-bottom">
        © {new Date().getFullYear()} Saad Olayinka. Built with passion and precision.
      </div>

      {/* Back to top button */}
      <button onClick={scrollToTop} className="back-to-top">
        <ArrowUp size={20}/>
      </button>
    </footer>
  );
};

export default Footer;