import Navbar from '../../components/Navbar/Navbar';
import Footer from '../../components/Footer/Footer';
import './Guidelines.css';
import { FileText, Image, CreditCard, Briefcase } from 'lucide-react';

const Documents = () => {
  return (
    <div className="min-h-screen">
      <Navbar />
      <main className="guidelines-page">
        <section className="guidelines-hero">
          <div className="guidelines-hero-content">
            <h1>Required Documents</h1>
            <p>Complete list of documents needed for your visa application</p>
          </div>
        </section>

        <section className="guidelines-content">
          <div className="guidelines-container">
            <div className="document-categories">
              <div className="document-category">
                <div className="category-header">
                  <FileText className="category-icon" />
                  <h3>Identity Documents</h3>
                </div>
                <ul>
                  <li>Valid passport (minimum 6 months validity beyond travel dates)</li>
                  <li>Previous passports (if applicable)</li>
                  <li>National ID card</li>
                  <li>Birth certificate</li>
                  <li>Marriage certificate (if applicable)</li>
                </ul>
              </div>

              <div className="document-category">
                <div className="category-header">
                  <Image className="category-icon" />
                  <h3>Photographs</h3>
                </div>
                <ul>
                  <li>Recent passport-sized photographs (2 copies)</li>
                  <li>White or light-colored background</li>
                  <li>Size: 2x2 inches (51x51mm)</li>
                  <li>Taken within the last 6 months</li>
                  <li>Digital format: JPEG or PNG, minimum 600x600 pixels</li>
                </ul>
              </div>

              <div className="document-category">
                <div className="category-header">
                  <CreditCard className="category-icon" />
                  <h3>Financial Documents</h3>
                </div>
                <ul>
                  <li>Bank statements (last 6 months)</li>
                  <li>Proof of income (pay slips, tax returns)</li>
                  <li>Sponsorship letter (if applicable)</li>
                  <li>Property ownership documents</li>
                  <li>Investment statements</li>
                </ul>
              </div>

              <div className="document-category">
                <div className="category-header">
                  <Briefcase className="category-icon" />
                  <h3>Supporting Documents</h3>
                </div>
                <ul>
                  <li>Travel itinerary and flight reservations</li>
                  <li>Hotel bookings or accommodation proof</li>
                  <li>Travel insurance certificate</li>
                  <li>Employment letter or business registration</li>
                  <li>Purpose of visit documentation</li>
                  <li>Invitation letter (if applicable)</li>
                  <li>Educational certificates (for student visas)</li>
                  <li>Medical examination report (if required)</li>
                  <li>Police clearance certificate (if required)</li>
                </ul>
              </div>
            </div>

            <div className="document-tips">
              <h2>Document Submission Tips</h2>
              <div className="tips-grid">
                <div className="tip-card">
                  <h4>Format Guidelines</h4>
                  <p>All documents must be in PDF or JPEG format. File size should not exceed 5MB per document.</p>
                </div>
                <div className="tip-card">
                  <h4>Quality Standards</h4>
                  <p>Ensure all scanned documents are clear, legible, and show all four corners of the document.</p>
                </div>
                <div className="tip-card">
                  <h4>Translation Requirements</h4>
                  <p>Documents not in English must be accompanied by certified translations.</p>
                </div>
                <div className="tip-card">
                  <h4>Color vs Black & White</h4>
                  <p>Color scans are preferred for identity documents and photographs. Black and white acceptable for financial documents.</p>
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

export default Documents;
