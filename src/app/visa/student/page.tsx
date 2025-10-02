import Navbar from '../../components/Navbar/Navbar';
import Footer from '../../components/Footer/Footer';
import './VisaPage.css';
import { Clock, DollarSign, FileText, CheckCircle } from 'lucide-react';

const Student = () => {
  return (
    <div className="min-h-screen">
      <Navbar />
      <main className="visa-page">
        <section className="visa-hero">
          <div className="visa-hero-content">
            <h1>Student Visa</h1>
            <p>Pursue your academic dreams with our comprehensive student visa services</p>
          </div>
        </section>

        <section className="visa-content">
          <div className="visa-container">
            <div className="visa-overview">
              <h2>Overview</h2>
              <p>
                A student visa allows you to study at an accredited educational institution. 
                The visa duration typically covers the length of your academic program plus additional time for practical training.
              </p>
            </div>

            <div className="visa-grid">
              <div className="visa-info-card">
                <Clock className="info-icon" />
                <h3>Processing Time</h3>
                <p>15-30 business days</p>
              </div>

              <div className="visa-info-card">
                <DollarSign className="info-icon" />
                <h3>Visa Fee</h3>
                <p>$185 - $250</p>
              </div>

              <div className="visa-info-card">
                <FileText className="info-icon" />
                <h3>Validity</h3>
                <p>Duration of study + 60 days</p>
              </div>

              <div className="visa-info-card">
                <CheckCircle className="info-icon" />
                <h3>Success Rate</h3>
                <p>89% approval</p>
              </div>
            </div>

            <div className="visa-requirements">
              <h2>Required Documents</h2>
              <ul>
                <li>Valid passport (minimum 6 months validity)</li>
                <li>Letter of acceptance from educational institution</li>
                <li>Proof of financial support</li>
                <li>Academic transcripts and certificates</li>
                <li>Language proficiency test results (IELTS/TOEFL)</li>
                <li>Completed visa application form</li>
                <li>Recent passport-sized photographs</li>
                <li>Medical examination certificate</li>
                <li>Police clearance certificate</li>
                <li>Statement of purpose</li>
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

export default Student;
