'use client';

import { useState } from 'react';
import Navbar from '../../components/Navbar/Navbar';
import Footer from '../../components/Footer/Footer';
import './Support.css';
import { Mail, Phone, MapPin, Clock, Send } from 'lucide-react';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      setFormData({ name: '', email: '', subject: '', message: '' });
    }, 3000);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  return (
    <div className="min-h-screen">
      <Navbar />
      <main className="support-page">
        <section className="support-hero">
          <div className="support-hero-content">
            <h1>Contact Us</h1>
            <p>We&apos;re here to help with your visa application</p>
          </div>
        </section>

        <section className="support-content">
          <div className="support-container">
            <div className="contact-grid">
              <div className="contact-info">
                <h2>Get in Touch</h2>
                <p>Have questions about your visa application? Our team is ready to assist you.</p>

                <div className="contact-methods">
                  <div className="contact-method">
                    <Mail className="contact-icon" />
                    <div>
                      <h4>Email</h4>
                      <p>support@globalvisaportal.com</p>
                    </div>
                  </div>

                  <div className="contact-method">
                    <Phone className="contact-icon" />
                    <div>
                      <h4>Phone</h4>
                      <p>+1 (800) 123-4567</p>
                    </div>
                  </div>

                  <div className="contact-method">
                    <MapPin className="contact-icon" />
                    <div>
                      <h4>Office</h4>
                      <p>123 Visa Street, Suite 100<br />Washington, DC 20001</p>
                    </div>
                  </div>

                  <div className="contact-method">
                    <Clock className="contact-icon" />
                    <div>
                      <h4>Business Hours</h4>
                      <p>Monday - Friday: 9:00 AM - 6:00 PM<br />Saturday: 10:00 AM - 2:00 PM</p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="contact-form-wrapper">
                <h2>Send us a Message</h2>
                <form onSubmit={handleSubmit} className="contact-form">
                  <div className="form-group">
                    <label htmlFor="name">Full Name</label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      required
                      placeholder="John Doe"
                    />
                  </div>

                  <div className="form-group">
                    <label htmlFor="email">Email Address</label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      required
                      placeholder="john@example.com"
                    />
                  </div>

                  <div className="form-group">
                    <label htmlFor="subject">Subject</label>
                    <select
                      id="subject"
                      name="subject"
                      value={formData.subject}
                      onChange={handleChange}
                      required
                    >
                      <option value="">Select a subject</option>
                      <option value="application">Application Status</option>
                      <option value="documents">Document Requirements</option>
                      <option value="payment">Payment Issues</option>
                      <option value="technical">Technical Support</option>
                      <option value="other">Other</option>
                    </select>
                  </div>

                  <div className="form-group">
                    <label htmlFor="message">Message</label>
                    <textarea
                      id="message"
                      name="message"
                      value={formData.message}
                      onChange={handleChange}
                      required
                      rows={6}
                      placeholder="How can we help you?"
                    ></textarea>
                  </div>

                  <button type="submit" className="submit-button">
                    <span>Send Message</span>
                    <Send size={20} />
                  </button>

                  {submitted && (
                    <div className="success-message">
                      <p>Thank you! Your message has been sent successfully.</p>
                    </div>
                  )}
                </form>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default Contact;
