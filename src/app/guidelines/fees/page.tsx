import Navbar from '../../components/Navbar/Navbar';
import Footer from '../../components/Footer/Footer';
import './Guidelines.css';
import { DollarSign, CreditCard, Smartphone } from 'lucide-react';

const Fees = () => {
  return (
    <div className="min-h-screen">
      <Navbar />
      <main className="guidelines-page">
        <section className="guidelines-hero">
          <div className="guidelines-hero-content">
            <h1>Fees & Payment</h1>
            <p>Transparent pricing and flexible payment options</p>
          </div>
        </section>

        <section className="guidelines-content">
          <div className="guidelines-container">
            <div className="fees-table">
              <h2>Visa Application Fees</h2>
              <table>
                <thead>
                  <tr>
                    <th>Visa Type</th>
                    <th>Application Fee</th>
                    <th>Processing Fee</th>
                    <th>Total</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td>Tourist Visa</td>
                    <td>$160</td>
                    <td>$40</td>
                    <td>$200</td>
                  </tr>
                  <tr>
                    <td>Student Visa</td>
                    <td>$185</td>
                    <td>$65</td>
                    <td>$250</td>
                  </tr>
                  <tr>
                    <td>Work Visa</td>
                    <td>$190</td>
                    <td>$310</td>
                    <td>$500</td>
                  </tr>
                  <tr>
                    <td>Transit Visa</td>
                    <td>$60</td>
                    <td>$40</td>
                    <td>$100</td>
                  </tr>
                </tbody>
              </table>
            </div>

            <div className="payment-methods">
              <h2>Accepted Payment Methods</h2>
              <div className="payment-grid">
                <div className="payment-card">
                  <CreditCard className="payment-icon" />
                  <h3>Credit/Debit Card</h3>
                  <p>Visa, Mastercard, American Express</p>
                  <span className="processing-time">Instant processing</span>
                </div>

                <div className="payment-card">
                  <Smartphone className="payment-icon" />
                  <h3>Digital Wallets</h3>
                  <p>PayPal, Apple Pay, Google Pay</p>
                  <span className="processing-time">Instant processing</span>
                </div>

                <div className="payment-card">
                  <DollarSign className="payment-icon" />
                  <h3>Bank Transfer</h3>
                  <p>Direct bank transfer or wire</p>
                  <span className="processing-time">1-3 business days</span>
                </div>
              </div>
            </div>

            <div className="fee-notes">
              <h2>Important Notes</h2>
              <div className="notes-list">
                <div className="note-item">
                  <h4>Non-Refundable Fees</h4>
                  <p>Application fees are non-refundable, regardless of the outcome of your application.</p>
                </div>
                <div className="note-item">
                  <h4>Additional Costs</h4>
                  <p>Additional fees may apply for expedited processing, courier services, or additional documentation.</p>
                </div>
                <div className="note-item">
                  <h4>Currency</h4>
                  <p>All fees are listed in USD. Payment in other currencies will be converted at the current exchange rate.</p>
                </div>
                <div className="note-item">
                  <h4>Payment Confirmation</h4>
                  <p>You will receive a payment receipt via email immediately after successful payment.</p>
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

export default Fees;
