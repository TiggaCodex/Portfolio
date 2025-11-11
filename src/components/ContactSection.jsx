import React, { useRef, useState } from "react";
import emailjs from "emailjs-com";
import Swal from "sweetalert2";
import "sweetalert2/dist/sweetalert2.min.css"; 

const ContactSection = () => {
  const form = useRef();
  const [loading, setLoading] = useState(false);

  const sendEmail = (e) => {
    e.preventDefault();
    setLoading(true);

    emailjs
      .sendForm(
        "service_ua7cn9r", 
        "template_k6zceml", 
        form.current,
        "public_JDVhpogg_PeRydCnr" 
      )
      .then(
        () => {
          setLoading(false);
          Swal.fire({
            title: "Message Sent!",
            text: "Thanks for reaching out! I’ll get back to you shortly.",
            icon: "success",
            background: "rgba(255, 255, 255, 0.15)",
            color: "#fff",
            backdrop: `
              rgba(0, 0, 0, 0.6)
              url("https://i.gifer.com/origin/8e/8ed51a6fba7c0d2f4d6eec2b9a4e78b1.gif")
              center top
              no-repeat
            `,
            confirmButtonColor: "#4f46e5",
            customClass: {
              popup: "glass-alert",
            },
          });
          e.target.reset();
        },
        (error) => {
          setLoading(false);
          Swal.fire({
            title: "Oops!",
            text: "Something went wrong. Please try again later.",
            icon: "error",
            background: "rgba(255, 255, 255, 0.15)",
            color: "#fff",
            backdrop: `
              rgba(0, 0, 0, 0.6)
              url("https://i.gifer.com/origin/9b/9bda2e7275f6ec2f5826f5a4eb65e0f1.gif")
              center top
              no-repeat
            `,
            confirmButtonColor: "#ef4444",
            customClass: {
              popup: "glass-alert",
            },
          });
          console.error("EmailJS Error:", error.text);
        }
      );
  };

  return (
    <section id="contact" className="contact-section">
      <div className="contact-container glass-card">
        <h2 className="section-title">Get in Touch</h2>
        <p className="section-subtitle">
          Have a project or idea? Let’s bring it to life together.
        </p>

        <form ref={form} onSubmit={sendEmail} className="contact-form">
          <input
            type="text"
            name="from_name"
            placeholder="Your Name"
            required
          />
          <input
            type="email"
            name="from_email"
            placeholder="Your Email"
            required
          />
          <textarea
            name="message"
            placeholder="Your Message"
            rows="6"
            required
          ></textarea>
          <button type="submit" disabled={loading}>
            {loading ? "Sending..." : "Send Message"}
          </button>
        </form>
      </div>
    </section>
  );
};

export default ContactSection;