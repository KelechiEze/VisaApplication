import Navbar from '../components/Navbar/Navbar';
import Footer from '../components/Footer/Footer';
import './Cookies.css';

const Cookies = () => {
  return (
    <div className="min-h-screen">
      <Navbar />
      <main className="cookies-page">
        <section className="cookies-hero">
          <div className="cookies-hero-content">
            <h1>Cookie Policy</h1>
            <p>Understanding how we use cookies</p>
          </div>
        </section>

        <section className="cookies-content">
          <div className="cookies-container">
            <div className="cookies-section">
              <h2>What Are Cookies</h2>
              <p>
                Cookies are small text files that are placed on your device when you visit our website. 
                They help us provide you with a better experience by remembering your preferences and 
                understanding how you use our site.
              </p>
            </div>

            <div className="cookies-section">
              <h2>How We Use Cookies</h2>
              <p>
                We use cookies to maintain your session, remember your login information, track your 
                application progress, analyze site traffic, and improve our services. Some cookies are 
                essential for the website to function properly.
              </p>
            </div>

            <div className="cookies-section">
              <h2>Types of Cookies We Use</h2>
              <p>
                <strong>Essential Cookies:</strong> Required for the website to function. These include 
                session cookies and security cookies.
              </p>
              <p>
                <strong>Performance Cookies:</strong> Help us understand how visitors interact with our 
                website by collecting anonymous information.
              </p>
              <p>
                <strong>Functionality Cookies:</strong> Enable personalized features and remember your 
                preferences.
              </p>
            </div>

            <div className="cookies-section">
              <h2>Managing Cookies</h2>
              <p>
                You can control and manage cookies through your browser settings. Most browsers allow 
                you to refuse or accept cookies, delete existing cookies, and set preferences for certain 
                websites. Please note that disabling cookies may affect the functionality of our website.
              </p>
            </div>

            <div className="cookies-section">
              <h2>Contact Us</h2>
              <p>
                If you have questions about our Cookie Policy, please contact us at 
                privacy@globalvisa.com or call +1 (555) 123-4567.
              </p>
            </div>

            <div className="cookies-updated">
              <p>Last Updated: January 2025</p>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default Cookies;
