'use client';

import { useState } from 'react';
import { ChevronDown, Mail, Send } from 'lucide-react';
import './Support.css';

const faqs = [
  {
    question: 'How long does visa processing take?',
    answer: 'Processing times vary by visa type and destination. Tourist visas typically take 5-10 business days, while work and student visas may take 2-6 weeks. Express processing is available for urgent applications.',
  },
  {
    question: 'What documents do I need for my application?',
    answer: 'Required documents include a valid passport, passport-sized photographs, completed application form, proof of financial means, travel itinerary, and purpose-specific documents (invitation letter, enrollment letter, employment contract, etc.).',
  },
  {
    question: 'Can I track my visa application status?',
    answer: 'Yes! Use our application tracking system with your unique application ID to check real-time status updates of your visa application.',
  },
  {
    question: 'What payment methods do you accept?',
    answer: 'We accept all major credit cards, debit cards, PayPal, and bank transfers. All payments are processed securely through encrypted channels.',
  },
  {
    question: 'What if my visa application is rejected?',
    answer: 'If your application is rejected, we provide a detailed explanation of the reasons. You may reapply after addressing the concerns, or you can appeal the decision with our assistance.',
  },
];

const Support = () => {
  const [openFaq, setOpenFaq] = useState<number | null>(null);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });
  const [submitted, setSubmitted] = useState(false);

  const toggleFaq = (index: number) => {
    setOpenFaq(openFaq === index ? null : index);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      setFormData({ name: '', email: '', subject: '', message: '' });
    }, 3000);
  };

  return (
    <section className="support-section">
      <div className="support-container">
        <div className="section-header">
          <h2 className="section-title">Support & Contact</h2>
          <p className="section-subtitle">
            Get help with your visa application
          </p>
        </div>

        <div className="support-grid">
          <div className="faq-container">
            <h3 className="subsection-title">Frequently Asked Questions</h3>
            <div className="faq-list">
              {faqs.map((faq, index) => (
                <div key={index} className="faq-item">
                  <button
                    className="faq-question"
                    onClick={() => toggleFaq(index)}
                  >
                    <span>{faq.question}</span>
                    <ChevronDown
                      className={`faq-icon ${openFaq === index ? 'rotate' : ''}`}
                      size={20}
                    />
                  </button>
                  <div className={`faq-answer ${openFaq === index ? 'open' : ''}`}>
                    <p>{faq.answer}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="contact-container">
            <h3 className="subsection-title">Contact Us</h3>
            <form className="contact-form" onSubmit={handleSubmit}>
              <div className="form-group">
                <label htmlFor="name">Full Name</label>
                <input
                  type="text"
                  id="name"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  required
                />
              </div>

              <div className="form-group">
                <label htmlFor="email">Email Address</label>
                <input
                  type="email"
                  id="email"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  required
                />
              </div>

              <div className="form-group">
                <label htmlFor="subject">Subject</label>
                <input
                  type="text"
                  id="subject"
                  value={formData.subject}
                  onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                  required
                />
              </div>

              <div className="form-group">
                <label htmlFor="message">Message</label>
                <textarea
                  id="message"
                  rows={5}
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  required
                />
              </div>

              <button type="submit" className="submit-button">
                <Mail size={20} />
                <span>Send Message</span>
                <Send size={18} />
              </button>

              {submitted && (
                <div className="success-message">
                  <div className="checkmark">✓</div>
                  <p>Message sent successfully! We&apos;ll get back to you soon.</p>
                </div>
              )}
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Support;
