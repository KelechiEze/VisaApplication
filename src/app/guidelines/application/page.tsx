import Navbar from '../../components/Navbar/Navbar';
import Footer from '../../components/Footer/Footer';
import './Guidelines.css';
import { CheckCircle } from 'lucide-react';

const Application = () => {
  return (
    <div className="min-h-screen">
      <Navbar />
      <main className="guidelines-page">
        <section className="guidelines-hero">
          <div className="guidelines-hero-content">
            <h1>Application Process</h1>
            <p>Step-by-step guide to completing your visa application</p>
          </div>
        </section>

        <section className="guidelines-content">
          <div className="guidelines-container">
            <div className="timeline">
              <div className="timeline-item">
                <div className="timeline-marker">
                  <CheckCircle />
                </div>
                <div className="timeline-content">
                  <h3>Step 1: Choose Your Visa Type</h3>
                  <p>Select the appropriate visa category based on your travel purpose (tourist, student, work, or transit).</p>
                </div>
              </div>

              <div className="timeline-item">
                <div className="timeline-marker">
                  <CheckCircle />
                </div>
                <div className="timeline-content">
                  <h3>Step 2: Gather Required Documents</h3>
                  <p>Collect all necessary documents including passport, photographs, financial statements, and supporting documentation.</p>
                </div>
              </div>

              <div className="timeline-item">
                <div className="timeline-marker">
                  <CheckCircle />
                </div>
                <div className="timeline-content">
                  <h3>Step 3: Complete Online Application</h3>
                  <p>Fill out the application form accurately with all required information. Review carefully before submission.</p>
                </div>
              </div>

              <div className="timeline-item">
                <div className="timeline-marker">
                  <CheckCircle />
                </div>
                <div className="timeline-content">
                  <h3>Step 4: Upload Documents</h3>
                  <p>Scan and upload all required documents in the specified format (PDF or JPEG).</p>
                </div>
              </div>

              <div className="timeline-item">
                <div className="timeline-marker">
                  <CheckCircle />
                </div>
                <div className="timeline-content">
                  <h3>Step 5: Pay Application Fee</h3>
                  <p>Complete the payment process using your preferred payment method (card, bank transfer, or PayPal).</p>
                </div>
              </div>

              <div className="timeline-item">
                <div className="timeline-marker">
                  <CheckCircle />
                </div>
                <div className="timeline-content">
                  <h3>Step 6: Track Your Application</h3>
                  <p>Use your application ID to monitor the status of your visa application online.</p>
                </div>
              </div>

              <div className="timeline-item">
                <div className="timeline-marker">
                  <CheckCircle />
                </div>
                <div className="timeline-content">
                  <h3>Step 7: Receive Decision</h3>
                  <p>You will be notified via email once a decision has been made on your application.</p>
                </div>
              </div>
            </div>

            <div className="guidelines-cta">
              <a href="/apply" className="apply-button">Start Your Application</a>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default Application;
