import Navbar from '../../components/Navbar/Navbar';
import Footer from '../../components/Footer/Footer';
import './VisaPage.css';
import { Clock, DollarSign, FileText, CheckCircle } from 'lucide-react';

const Tourist = () => {
  return (
    <div className="min-h-screen">
      <Navbar />
      <main className="visa-page">
        <section className="visa-hero">
          <div className="visa-hero-content">
            <h1>Tourist Visa</h1>
            <p>Explore the world with our streamlined tourist visa application process</p>
          </div>
        </section>

        <section className="visa-content">
          <div className="visa-container">
            <div className="visa-overview">
              <h2>Overview</h2>
              <p>
                A tourist visa allows you to visit a country for leisure, sightseeing, or visiting friends and family. 
                The duration typically ranges from 30 to 180 days, depending on the destination country.
              </p>
            </div>

            <div className="visa-grid">
              <div className="visa-info-card">
                <Clock className="info-icon" />
                <h3>Processing Time</h3>
                <p>5-15 business days</p>
              </div>

              <div className="visa-info-card">
                <DollarSign className="info-icon" />
                <h3>Visa Fee</h3>
                <p>$160 - $200</p>
              </div>

              <div className="visa-info-card">
                <FileText className="info-icon" />
                <h3>Validity</h3>
                <p>Up to 6 months</p>
              </div>

              <div className="visa-info-card">
                <CheckCircle className="info-icon" />
                <h3>Success Rate</h3>
                <p>94% approval</p>
              </div>
            </div>

            <div className="visa-requirements">
              <h2>Required Documents</h2>
              <ul>
                <li>Valid passport (minimum 6 months validity)</li>
                <li>Completed visa application form</li>
                <li>Recent passport-sized photographs</li>
                <li>Proof of travel arrangements (flight bookings)</li>
                <li>Hotel reservations or invitation letter</li>
                <li>Bank statements (last 6 months)</li>
                <li>Employment letter or proof of occupation</li>
                <li>Travel insurance coverage</li>
              </ul>
            </div>

            <div className="visa-cta">
              <a href="/apply" className="apply-button">Apply Now</a>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default Tourist;
