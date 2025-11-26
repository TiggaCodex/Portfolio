import React from 'react';
import { testimonials } from '../data/testimonials';

const Testimonials = () => {
  return (
    <section id="testimonials">
      <h2 className="section-title">Testimonials</h2>
      <div className="container testimonials-grid">
        {testimonials.map((testimonial, i) => (
          <div className="glass-card testimonial-card" key={i}>
            <p>"{testimonial.quote}"</p>
            <h4>{testimonial.author}</h4>
            <p><em>{testimonial.company}</em></p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Testimonials;
