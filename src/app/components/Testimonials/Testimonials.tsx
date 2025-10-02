import './Testimonials.css';
import { Star } from 'lucide-react';

const Testimonials = () => {
  const testimonials = [
    {
      name: "Sarah Johnson",
      country: "United States",
      visa: "Tourist Visa",
      rating: 5,
      text: "The entire process was smooth and straightforward. I received my visa in just 8 days! The support team was incredibly helpful throughout."
    },
    {
      name: "Michael Chen",
      country: "Canada",
      visa: "Student Visa",
      rating: 5,
      text: "Excellent service! They guided me through every step of the application process. I got my student visa approved without any hassles."
    },
    {
      name: "Priya Patel",
      country: "India",
      visa: "Work Visa",
      rating: 5,
      text: "Professional and efficient. The document checklist was very helpful, and the tracking system kept me updated throughout the process."
    },
    {
      name: "David Martinez",
      country: "Mexico",
      visa: "Tourist Visa",
      rating: 5,
      text: "I was nervous about applying, but the team made everything so easy. Highly recommend their services to anyone needing a visa."
    }
  ];

  return (
    <section className="testimonials-section">
      <div className="testimonials-container">
        <h2>What Our Clients Say</h2>
        <p className="testimonials-subtitle">Real experiences from real travelers</p>
        
        <div className="testimonials-grid">
          {testimonials.map((testimonial, index) => (
            <div key={index} className="testimonial-card">
              <div className="testimonial-header">
                <div className="testimonial-avatar">
                  {testimonial.name.split(' ').map(n => n[0]).join('')}
                </div>
                <div className="testimonial-info">
                  <h4>{testimonial.name}</h4>
                  <p>{testimonial.country}</p>
                </div>
              </div>
              
              <div className="testimonial-rating">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star key={i} size={18} fill="currentColor" />
                ))}
              </div>
              
              <p className="testimonial-text">{testimonial.text}</p>
              
              <div className="testimonial-visa">{testimonial.visa}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
