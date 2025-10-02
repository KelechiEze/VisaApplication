import Navbar from '../../components/Navbar/Navbar';
import Footer from '../../components/Footer/Footer';
import './VisaPage.css';
import { Clock, DollarSign, FileText, CheckCircle } from 'lucide-react';

const Transit = () => {
  return (
    <div className="min-h-screen">
      <Navbar />
      <main className="visa-page">
        <section className="visa-hero">
          <div className="visa-hero-content">
            <h1>Transit Visa</h1>
            <p>Seamless travel through connecting countries with our transit visa service</p>
          </div>
        </section>

        <section className="visa-content">
          <div className="visa-container">
            <div className="visa-overview">
              <h2>Overview</h2>
              <p>
                A transit visa allows you to pass through a country while traveling to your final destination. 
                It&apos;s typically valid for a short period, usually 24-72 hours.
              </p>
            </div>

            <div className="visa-grid">
              <div className="visa-info-card">
                <Clock className="info-icon" />
                <h3>Processing Time</h3>
                <p>3-7 business days</p>
              </div>

              <div className="visa-info-card">
                <DollarSign className="info-icon" />
                <h3>Visa Fee</h3>
                <p>$60 - $100</p>
              </div>

              <div className="visa-info-card">
                <FileText className="info-icon" />
                <h3>Validity</h3>
                <p>24-72 hours</p>
              </div>

              <div className="visa-info-card">
                <CheckCircle className="info-icon" />
                <h3>Success Rate</h3>
                <p>96% approval</p>
              </div>
            </div>

            <div className="visa-requirements">
              <h2>Required Documents</h2>
              <ul>
                <li>Valid passport (minimum 6 months validity)</li>
                <li>Confirmed onward flight tickets</li>
                <li>Visa for final destination (if required)</li>
                <li>Completed visa application form</li>
                <li>Recent passport-sized photographs</li>
                <li>Proof of sufficient funds</li>
                <li>Travel itinerary</li>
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

export default Transit;
