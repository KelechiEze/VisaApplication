import { Mail, Phone, MapPin, Facebook, Twitter, Linkedin, Instagram } from 'lucide-react';
import Link from 'next/link';
import './Footer.css';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-overlay" />
      <div className="footer-container">
        <div className="footer-grid">
          <div className="footer-column">
            <h3 className="footer-heading">Quick Links</h3>
            <ul className="footer-links">
              <li><Link href="/visa/tourist">Tourist Visa</Link></li>
              <li><Link href="/visa/student">Student Visa</Link></li>
              <li><Link href="/visa/work">Work Visa</Link></li>
              <li><Link href="/visa/transit">Transit Visa</Link></li>
              <li><Link href="/apply">Apply Now</Link></li>
              <li><Link href="/support/track">Track Application</Link></li>
            </ul>
          </div>

          <div className="footer-column">
            <h3 className="footer-heading">Contact Info</h3>
            <ul className="footer-contacts">
              <li>
                <Mail size={18} />
                <span>support@globalvisa.com</span>
              </li>
              <li>
                <Phone size={18} />
                <span>+1 (555) 123-4567</span>
              </li>
              <li>
                <MapPin size={18} />
                <span>123 Visa Plaza, International District, NY 10001</span>
              </li>
            </ul>
          </div>

          <div className="footer-column">
            <h3 className="footer-heading">Connect With Us</h3>
            <div className="social-links">
              <a href="#" className="social-link" aria-label="Facebook">
                <Facebook size={24} />
              </a>
              <a href="#" className="social-link" aria-label="Twitter">
                <Twitter size={24} />
              </a>
              <a href="#" className="social-link" aria-label="LinkedIn">
                <Linkedin size={24} />
              </a>
              <a href="#" className="social-link" aria-label="Instagram">
                <Instagram size={24} />
              </a>
            </div>
            <p className="footer-text">
              Follow us for visa updates, travel tips, and immigration news.
            </p>
          </div>
        </div>

        <div className="footer-bottom">
          <p>&copy; 2025 Global Visa Portal. All rights reserved.</p>
          <div className="footer-bottom-links">
            <Link href="/privacy">Privacy Policy</Link>
            <Link href="/terms">Terms of Service</Link>
            <Link href="/cookies">Cookie Policy</Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
