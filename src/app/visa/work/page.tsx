import Navbar from '../../components/Navbar/Navbar';
import Footer from '../../components/Footer/Footer';
import './VisaPage.css';
import { Clock, DollarSign, FileText, CheckCircle } from 'lucide-react';

const Work = () => {
  return (
    <div className="min-h-screen">
      <Navbar />
      <main className="visa-page">
        <section className="visa-hero">
          <div className="visa-hero-content">
            <h1>Work Visa</h1>
            <p>Build your international career with our expert work visa assistance</p>
          </div>
        </section>

        <section className="visa-content">
          <div className="visa-container">
            <div className="visa-overview">
              <h2>Overview</h2>
              <p>
                A work visa enables you to legally work in a foreign country. 
                It requires employer sponsorship and is typically tied to a specific job position and duration.
              </p>
            </div>

            <div className="visa-grid">
              <div className="visa-info-card">
                <Clock className="info-icon" />
                <h3>Processing Time</h3>
                <p>30-60 business days</p>
              </div>

              <div className="visa-info-card">
                <DollarSign className="info-icon" />
                <h3>Visa Fee</h3>
                <p>$190 - $500</p>
              </div>

              <div className="visa-info-card">
                <FileText className="info-icon" />
                <h3>Validity</h3>
                <p>1-3 years (renewable)</p>
              </div>

              <div className="visa-info-card">
                <CheckCircle className="info-icon" />
                <h3>Success Rate</h3>
                <p>87% approval</p>
              </div>
            </div>

            <div className="visa-requirements">
              <h2>Required Documents</h2>
              <ul>
                <li>Valid passport (minimum 6 months validity)</li>
                <li>Job offer letter from sponsoring employer</li>
                <li>Employment contract</li>
                <li>Proof of qualifications and experience</li>
                <li>Educational certificates and transcripts</li>
                <li>Professional certifications</li>
                <li>Completed visa application form</li>
                <li>Recent passport-sized photographs</li>
                <li>Medical examination certificate</li>
                <li>Police clearance certificate</li>
                <li>Proof of accommodation</li>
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

export default Work;
