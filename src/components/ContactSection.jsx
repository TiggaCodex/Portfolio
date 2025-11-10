import React, { useState } from "react";
// Uncomment if using Firebase
// import { addMessage } from "../firebase"; 
// Formspree endpoint
const FORMSPREE_URL = "https://formspree.io/f/manawrje";

const ContactSection = () => {
  const [status, setStatus] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();

    const data = {
      name: e.target.name.value,
      email: e.target.email.value,
      message: e.target.message.value,
      createdAt: new Date(),
    };

    try {
      // Option 1: Formspree
      const formData = new FormData(e.target);
      const response = await fetch(FORMSPREE_URL, {
        method: "POST",
        body: formData,
        headers: { Accept: "application/json" },
      });

      if (response.ok) {
        setStatus("Message sent successfully!");
        e.target.reset();
      } else {
        setStatus("Oops! Something went wrong.");
      }

      // Option 2: Firebase
      // await addMessage(data);
      // setStatus("Message saved successfully!");
      // e.target.reset();

    } catch (err) {
      console.error(err);
      setStatus("Failed to send message!");
    }
  };

  return (
    <section id="contact" className="section contact-section">
      <div className="container contact-container glass-card">
        <h2 className="section-title">Get in Touch</h2>
        <p className="section-subtitle">
          Have a project or just want to say hi? Fill the form below!
        </p>

        <form className="contact-form" onSubmit={handleSubmit}>
          <input type="text" name="name" placeholder="Your Name" required />
          <input type="email" name="email" placeholder="Your Email" required />
          <textarea name="message" placeholder="Your Message" required rows="6" />
          <button type="submit">Send Message</button>
          {status && <p className="status-msg">{status}</p>}
        </form>
      </div>
    </section>
  );
};

export default ContactSection;