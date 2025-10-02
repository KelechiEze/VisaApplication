import Navbar from '../components/Navbar/Navbar';
import Footer from '../components/Footer/Footer';
import './Privacy.css';

const Privacy = () => {
  return (
    <div className="min-h-screen">
      <Navbar />
      <main className="privacy-page">
        <section className="privacy-hero">
          <div className="privacy-hero-content">
            <h1>Privacy Policy</h1>
            <p>Your privacy is important to us</p>
          </div>
        </section>

        <section className="privacy-content">
          <div className="privacy-container">
            <div className="privacy-section">
              <h2>Information We Collect</h2>
              <p>
                We collect information that you provide directly to us when applying for a visa, 
                including but not limited to your name, contact information, passport details, 
                travel history, and supporting documentation.
              </p>
            </div>

            <div className="privacy-section">
              <h2>How We Use Your Information</h2>
              <p>
                Your information is used to process your visa application, verify your identity, 
                conduct security checks, and communicate with you about your application status. 
                We may also use your information to improve our services and comply with legal obligations.
              </p>
            </div>

            <div className="privacy-section">
              <h2>Information Sharing</h2>
              <p>
                We share your information with government authorities, immigration offices, and 
                security agencies as required for visa processing. We do not sell your personal 
                information to third parties.
              </p>
            </div>

            <div className="privacy-section">
              <h2>Data Security</h2>
              <p>
                We implement industry-standard security measures to protect your personal information 
                from unauthorized access, disclosure, alteration, or destruction. All data is encrypted 
                during transmission and storage.
              </p>
            </div>

            <div className="privacy-section">
              <h2>Data Retention</h2>
              <p>
                We retain your information for as long as necessary to process your application and 
                comply with legal requirements. Application records are typically maintained for 7 years.
              </p>
            </div>

            <div className="privacy-section">
              <h2>Your Rights</h2>
              <p>
                You have the right to access, correct, or delete your personal information. You may 
                also object to processing or request restriction of processing. To exercise these rights, 
                please contact our data protection officer.
              </p>
            </div>

            <div className="privacy-section">
              <h2>Contact Us</h2>
              <p>
                If you have questions about this Privacy Policy, please contact us at 
                privacy@globalvisa.com or call +1 (555) 123-4567.
              </p>
            </div>

            <div className="privacy-updated">
              <p>Last Updated: January 2025</p>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default Privacy;
