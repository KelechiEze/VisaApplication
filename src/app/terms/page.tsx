import Navbar from '../components/Navbar/Navbar';
import Footer from '../components/Footer/Footer';
import './Terms.css';

const Terms = () => {
  return (
    <div className="min-h-screen">
      <Navbar />
      <main className="terms-page">
        <section className="terms-hero">
          <div className="terms-hero-content">
            <h1>Terms & Conditions</h1>
            <p>Please read these terms carefully before using our services</p>
          </div>
        </section>

        <section className="terms-content">
          <div className="terms-container">
            <div className="terms-section">
              <h2>Acceptance of Terms</h2>
              <p>
                By accessing and using the Global Visa Portal website and services, you accept and 
                agree to be bound by these Terms and Conditions. If you do not agree to these terms, 
                please do not use our services.
              </p>
            </div>

            <div className="terms-section">
              <h2>Service Description</h2>
              <p>
                Global Visa Portal provides visa application processing services. We act as an 
                intermediary between applicants and relevant immigration authorities. We do not 
                guarantee visa approval, as final decisions rest with the respective government agencies.
              </p>
            </div>

            <div className="terms-section">
              <h2>Application Requirements</h2>
              <p>
                You are responsible for providing accurate, complete, and truthful information in your 
                visa application. Any false or misleading information may result in application rejection, 
                visa denial, or legal consequences. You must submit all required documents within the 
                specified timeframes.
              </p>
            </div>

            <div className="terms-section">
              <h2>Fees and Payments</h2>
              <p>
                All fees must be paid in full at the time of application submission unless otherwise 
                specified. Fees are non-refundable except in cases where we are unable to process your 
                application due to technical errors on our part. Government processing fees are separate 
                and non-refundable.
              </p>
            </div>

            <div className="terms-section">
              <h2>Processing Times</h2>
              <p>
                Processing times are estimates and may vary based on application volume, complexity, 
                and requirements from immigration authorities. We are not responsible for delays caused 
                by government agencies or circumstances beyond our control.
              </p>
            </div>

            <div className="terms-section">
              <h2>User Responsibilities</h2>
              <p>
                You agree to maintain the confidentiality of your account credentials and accept 
                responsibility for all activities under your account. You must notify us immediately 
                of any unauthorized use. You agree not to use our services for any unlawful purpose.
              </p>
            </div>

            <div className="terms-section">
              <h2>Intellectual Property</h2>
              <p>
                All content on this website, including text, graphics, logos, and software, is the 
                property of Global Visa Portal and protected by copyright laws. You may not reproduce, 
                distribute, or create derivative works without our written permission.
              </p>
            </div>

            <div className="terms-section">
              <h2>Limitation of Liability</h2>
              <p>
                Global Visa Portal shall not be liable for any indirect, incidental, special, or 
                consequential damages arising from your use of our services. Our total liability 
                shall not exceed the fees paid by you for the specific service in question.
              </p>
            </div>

            <div className="terms-section">
              <h2>Modifications</h2>
              <p>
                We reserve the right to modify these Terms and Conditions at any time. Changes will 
                be effective immediately upon posting. Your continued use of our services constitutes 
                acceptance of any modifications.
              </p>
            </div>

            <div className="terms-section">
              <h2>Contact Information</h2>
              <p>
                For questions about these Terms and Conditions, please contact us at 
                legal@globalvisa.com or call +1 (555) 123-4567.
              </p>
            </div>

            <div className="terms-updated">
              <p>Last Updated: January 2025</p>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default Terms;
