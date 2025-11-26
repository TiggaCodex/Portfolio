import React, { useRef } from "react";
import emailjs from "emailjs-com";
import Swal from "sweetalert2";
import { motion } from "framer-motion";
import { Mail, Phone, MapPin } from "lucide-react";

const Contact = () => {
  const form = useRef();

  const sendEmail = (e) => {
    e.preventDefault();

    emailjs
      .sendForm(
        import.meta.env.VITE_APP_EMAILJS_SERVICE_ID=service_ua7cn9r,
        import.meta.env.VITE_APP_EMAILJS_TEMPLATE_ID=template_k6zceml,
        form.current,
        import.meta.env.VITE_APP_EMAILJS_USER_ID=lpxO60EHBd8k_tAFq
      )
      .then(
        (result) => {
          console.log(result.text);
          Swal.fire({
            icon: "success",
            title: "Message Sent!",
            text: "I will get back to you shortly.",
          });
          e.target.reset();
        },
        (error) => {
          console.log(error.text);
          Swal.fire({
            icon: "error",
            title: "Oops...",
            text: "Something went wrong! Please try again.",
          });
        }
      );
  };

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
            <li>
              <Mail size={18} /> saadolayinkatajudeen@gmail.com
            </li>
            <li>
              <Phone size={18} /> +234(0)8142696998, +234(0)8114965493{" "}
            </li>
            <li>
              <MapPin size={18} />
              Ilorin, Kwara State, Nigeria
            </li>
          </ul>
        </motion.div>

        <motion.form
          ref={form}
          onSubmit={sendEmail}
          className="glass-card contact-form"
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
        >
          <input type="text" name="user_name" placeholder="Your Name" required />
          <input
            type="email"
            name="user_email"
            placeholder="Your Email"
            required
          />
          <textarea name="message" placeholder="Your Message" required></textarea>
          <button className="btn-primary" type="submit">
            Send Message
          </button>
        </motion.form>
      </div>
    </section>
  );
};

export default Contact;