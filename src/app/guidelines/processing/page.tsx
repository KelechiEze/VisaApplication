import Navbar from '../../components/Navbar/Navbar';
import Footer from '../../components/Footer/Footer';
import './Guidelines.css';
import { Clock, Zap, Calendar } from 'lucide-react';

const Processing = () => {
  return (
    <div className="min-h-screen">
      <Navbar />
      <main className="guidelines-page">
        <section className="guidelines-hero">
          <div className="guidelines-hero-content">
            <h1>Processing Times</h1>
            <p>Understand visa processing timelines and expedited options</p>
          </div>
        </section>

        <section className="guidelines-content">
          <div className="guidelines-container">
            <div className="processing-options">
              <div className="processing-card">
                <Clock className="processing-icon" />
                <h3>Standard Processing</h3>
                <div className="processing-details">
                  <div className="detail-item">
                    <span className="visa-type">Tourist Visa</span>
                    <span className="duration">5-15 business days</span>
                  </div>
                  <div className="detail-item">
                    <span className="visa-type">Student Visa</span>
                    <span className="duration">15-30 business days</span>
                  </div>
                  <div className="detail-item">
                    <span className="visa-type">Work Visa</span>
                    <span className="duration">30-60 business days</span>
                  </div>
                  <div className="detail-item">
                    <span className="visa-type">Transit Visa</span>
                    <span className="duration">3-7 business days</span>
                  </div>
                </div>
                <p className="processing-note">No additional fee</p>
              </div>

              <div className="processing-card featured">
                <Zap className="processing-icon" />
                <h3>Express Processing</h3>
                <div className="processing-details">
                  <div className="detail-item">
                    <span className="visa-type">Tourist Visa</span>
                    <span className="duration">2-5 business days</span>
                  </div>
                  <div className="detail-item">
                    <span className="visa-type">Student Visa</span>
                    <span className="duration">7-15 business days</span>
                  </div>
                  <div className="detail-item">
                    <span className="visa-type">Work Visa</span>
                    <span className="duration">15-30 business days</span>
                  </div>
                  <div className="detail-item">
                    <span className="visa-type">Transit Visa</span>
                    <span className="duration">1-3 business days</span>
                  </div>
                </div>
                <p className="processing-note">Additional $100 fee</p>
              </div>

              <div className="processing-card">
                <Calendar className="processing-icon" />
                <h3>Rush Processing</h3>
                <div className="processing-details">
                  <div className="detail-item">
                    <span className="visa-type">Tourist Visa</span>
                    <span className="duration">24-48 hours</span>
                  </div>
                  <div className="detail-item">
                    <span className="visa-type">Student Visa</span>
                    <span className="duration">3-7 business days</span>
                  </div>
                  <div className="detail-item">
                    <span className="visa-type">Work Visa</span>
                    <span className="duration">7-15 business days</span>
                  </div>
                  <div className="detail-item">
                    <span className="visa-type">Transit Visa</span>
                    <span className="duration">Same day</span>
                  </div>
                </div>
                <p className="processing-note">Additional $250 fee</p>
              </div>
            </div>

            <div className="processing-factors">
              <h2>Factors Affecting Processing Time</h2>
              <div className="factors-grid">
                <div className="factor-card">
                  <h4>Application Volume</h4>
                  <p>High season periods (summer, holidays) may result in longer processing times.</p>
                </div>
                <div className="factor-card">
                  <h4>Document Completeness</h4>
                  <p>Incomplete applications or missing documents will cause delays.</p>
                </div>
                <div className="factor-card">
                  <h4>Additional Verification</h4>
                  <p>Some applications may require additional background checks or interviews.</p>
                </div>
                <div className="factor-card">
                  <h4>Country of Origin</h4>
                  <p>Processing times may vary based on bilateral agreements and security protocols.</p>
                </div>
              </div>
            </div>

            <div className="processing-tips">
              <h2>Tips for Faster Processing</h2>
              <ul>
                <li>Apply well in advance of your travel dates (at least 3 months recommended)</li>
                <li>Ensure all documents are complete and properly formatted</li>
                <li>Provide accurate and consistent information throughout the application</li>
                <li>Respond promptly to any requests for additional information</li>
                <li>Consider express or rush processing for urgent travel needs</li>
                <li>Avoid peak application periods if possible</li>
              </ul>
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

export default Processing;
