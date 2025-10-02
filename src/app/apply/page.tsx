'use client';
import { useState } from 'react';
import Navbar from '../components/Navbar/Navbar';
import Footer from '../components/Footer/Footer';
import LoadingSpinner from '../components/LoadingSpinner/LoadingSpinner';
import './Apply.css';
import { FileText, User, Globe, Calendar, Upload, CreditCard } from 'lucide-react';

type VisaType = 'tourist' | 'student' | 'work' | 'transit' | null;
type FormStep = 'selection' | 'personal' | 'travel' | 'documents' | 'payment' | 'review';

const Apply = () => {
  const [loading, setLoading] = useState(false);
  const [showSuccessModal, setShowSuccessModal] = useState(false);
  const [selectedVisa, setSelectedVisa] = useState<VisaType>(null);
  const [currentStep, setCurrentStep] = useState<FormStep>('selection');
  const [formData, setFormData] = useState({
    // Personal Info
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    dateOfBirth: '',
    nationality: '',
    passportNumber: '',
    
    // Travel Details
    travelDate: '',
    returnDate: '',
    purpose: '',
    destination: '',
    accommodation: '',
    
    // Student specific
    institution: '',
    course: '',
    
    // Work specific
    employer: '',
    jobTitle: '',
    
    // Payment
    paymentMethod: ''
  });

  const handleVisaSelect = (visa: VisaType) => {
    setLoading(true);
    setSelectedVisa(visa);
    
    setTimeout(() => {
      setLoading(false);
      setCurrentStep('personal');
    }, 10000);
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleNext = () => {
    const steps: FormStep[] = ['selection', 'personal', 'travel', 'documents', 'payment', 'review'];
    const currentIndex = steps.indexOf(currentStep);
    if (currentIndex < steps.length - 1) {
      setCurrentStep(steps[currentIndex + 1]);
    }
  };

  const handleBack = () => {
    const steps: FormStep[] = ['selection', 'personal', 'travel', 'documents', 'payment', 'review'];
    const currentIndex = steps.indexOf(currentStep);
    if (currentIndex > 0) {
      setCurrentStep(steps[currentIndex - 1]);
    }
  };

  const handleSubmit = () => {
    setLoading(true);
    
    setTimeout(() => {
      setLoading(false);
      setShowSuccessModal(true);
    }, 15000);
  };

  const renderProgressBar = () => {
    const steps = ['Personal', 'Travel', 'Documents', 'Payment', 'Review'];
    const stepMap: Record<FormStep, number> = {
      'selection': 0,
      'personal': 1,
      'travel': 2,
      'documents': 3,
      'payment': 4,
      'review': 5
    };
    const currentProgress = stepMap[currentStep];

    return (
      <div className="progress-bar-container">
        {steps.map((step, index) => (
          <div key={step} className={`progress-step ${index + 1 <= currentProgress ? 'active' : ''}`}>
            <div className="progress-circle">{index + 1}</div>
            <span className="progress-label">{step}</span>
          </div>
        ))}
      </div>
    );
  };

  if (loading) {
    return <LoadingSpinner />;
  }

  return (
    <div className="min-h-screen">
      <Navbar />
      <main className="apply-page">
        <section className="apply-hero">
          <div className="apply-hero-content">
            <h1>Visa Application</h1>
            <p>Complete your application in a few simple steps</p>
          </div>
        </section>

        <section className="apply-content">
          <div className="apply-container">
            {currentStep !== 'selection' && renderProgressBar()}

            {currentStep === 'selection' && (
              <div className="visa-selection">
                <h2>Select Your Visa Type</h2>
                <p className="selection-subtitle">Choose the visa category that matches your travel purpose</p>
                
                <div className="visa-cards-grid">
                  <div className="visa-selection-card" onClick={() => handleVisaSelect('tourist')}>
                    <Globe className="visa-card-icon" />
                    <h3>Tourist Visa</h3>
                    <p>For leisure, sightseeing, and visiting friends/family</p>
                    <span className="select-button">Select</span>
                  </div>

                  <div className="visa-selection-card" onClick={() => handleVisaSelect('student')}>
                    <FileText className="visa-card-icon" />
                    <h3>Student Visa</h3>
                    <p>For pursuing academic studies at an educational institution</p>
                    <span className="select-button">Select</span>
                  </div>

                  <div className="visa-selection-card" onClick={() => handleVisaSelect('work')}>
                    <User className="visa-card-icon" />
                    <h3>Work Visa</h3>
                    <p>For employment opportunities with a sponsoring employer</p>
                    <span className="select-button">Select</span>
                  </div>

                  <div className="visa-selection-card" onClick={() => handleVisaSelect('transit')}>
                    <Calendar className="visa-card-icon" />
                    <h3>Transit Visa</h3>
                    <p>For passing through while traveling to another destination</p>
                    <span className="select-button">Select</span>
                  </div>
                </div>
              </div>
            )}

            {currentStep === 'personal' && (
              <div className="form-section">
                <h2>Personal Information</h2>
                <div className="form-grid">
                  <div className="form-field">
                    <label>First Name *</label>
                    <input type="text" name="firstName" value={formData.firstName} onChange={handleInputChange} required />
                  </div>
                  <div className="form-field">
                    <label>Last Name *</label>
                    <input type="text" name="lastName" value={formData.lastName} onChange={handleInputChange} required />
                  </div>
                  <div className="form-field">
                    <label>Email Address *</label>
                    <input type="email" name="email" value={formData.email} onChange={handleInputChange} required />
                  </div>
                  <div className="form-field">
                    <label>Phone Number *</label>
                    <input type="tel" name="phone" value={formData.phone} onChange={handleInputChange} required />
                  </div>
                  <div className="form-field">
                    <label>Date of Birth *</label>
                    <input type="date" name="dateOfBirth" value={formData.dateOfBirth} onChange={handleInputChange} required />
                  </div>
                  <div className="form-field">
                    <label>Nationality *</label>
                    <input type="text" name="nationality" value={formData.nationality} onChange={handleInputChange} required />
                  </div>
                  <div className="form-field full-width">
                    <label>Passport Number *</label>
                    <input type="text" name="passportNumber" value={formData.passportNumber} onChange={handleInputChange} required />
                  </div>
                </div>
                <div className="form-actions">
                  <button className="btn-secondary" onClick={handleBack}>Back</button>
                  <button className="btn-primary" onClick={handleNext}>Next</button>
                </div>
              </div>
            )}

            {currentStep === 'travel' && (
              <div className="form-section">
                <h2>Travel Details</h2>
                <div className="form-grid">
                  <div className="form-field">
                    <label>Travel Date *</label>
                    <input type="date" name="travelDate" value={formData.travelDate} onChange={handleInputChange} required />
                  </div>
                  <div className="form-field">
                    <label>Return Date *</label>
                    <input type="date" name="returnDate" value={formData.returnDate} onChange={handleInputChange} required />
                  </div>
                  <div className="form-field full-width">
                    <label>Destination *</label>
                    <input type="text" name="destination" value={formData.destination} onChange={handleInputChange} required />
                  </div>
                  <div className="form-field full-width">
                    <label>Purpose of Visit *</label>
                    <textarea name="purpose" value={formData.purpose} onChange={handleInputChange} rows={4} required />
                  </div>
                  <div className="form-field full-width">
                    <label>Accommodation Details *</label>
                    <textarea name="accommodation" value={formData.accommodation} onChange={handleInputChange} rows={3} required />
                  </div>
                  
                  {selectedVisa === 'student' && (
                    <>
                      <div className="form-field">
                        <label>Educational Institution *</label>
                        <input type="text" name="institution" value={formData.institution} onChange={handleInputChange} required />
                      </div>
                      <div className="form-field">
                        <label>Course/Program *</label>
                        <input type="text" name="course" value={formData.course} onChange={handleInputChange} required />
                      </div>
                    </>
                  )}
                  
                  {selectedVisa === 'work' && (
                    <>
                      <div className="form-field">
                        <label>Sponsoring Employer *</label>
                        <input type="text" name="employer" value={formData.employer} onChange={handleInputChange} required />
                      </div>
                      <div className="form-field">
                        <label>Job Title *</label>
                        <input type="text" name="jobTitle" value={formData.jobTitle} onChange={handleInputChange} required />
                      </div>
                    </>
                  )}
                </div>
                <div className="form-actions">
                  <button className="btn-secondary" onClick={handleBack}>Back</button>
                  <button className="btn-primary" onClick={handleNext}>Next</button>
                </div>
              </div>
            )}

            {currentStep === 'documents' && (
              <div className="form-section">
                <h2>Document Upload</h2>
                <div className="upload-section">
                  <div className="upload-card">
                    <Upload className="upload-icon" />
                    <h3>Passport Copy</h3>
                    <p>Upload a clear copy of your passport bio page</p>
                    <input type="file" accept="image/*,.pdf" />
                  </div>
                  <div className="upload-card">
                    <Upload className="upload-icon" />
                    <h3>Passport Photo</h3>
                    <p>Recent passport-sized photograph</p>
                    <input type="file" accept="image/*" />
                  </div>
                  <div className="upload-card">
                    <Upload className="upload-icon" />
                    <h3>Supporting Documents</h3>
                    <p>Bank statements, invitation letters, etc.</p>
                    <input type="file" accept="image/*,.pdf" multiple />
                  </div>
                  
                  {selectedVisa === 'student' && (
                    <div className="upload-card">
                      <Upload className="upload-icon" />
                      <h3>Acceptance Letter</h3>
                      <p>Letter from educational institution</p>
                      <input type="file" accept=".pdf" />
                    </div>
                  )}
                  
                  {selectedVisa === 'work' && (
                    <div className="upload-card">
                      <Upload className="upload-icon" />
                      <h3>Employment Contract</h3>
                      <p>Signed contract from employer</p>
                      <input type="file" accept=".pdf" />
                    </div>
                  )}
                </div>
                <div className="form-actions">
                  <button className="btn-secondary" onClick={handleBack}>Back</button>
                  <button className="btn-primary" onClick={handleNext}>Next</button>
                </div>
              </div>
            )}

            {currentStep === 'payment' && (
              <div className="form-section">
                <h2>Payment Information</h2>
                <div className="payment-methods">
                  <div className={`payment-method ${formData.paymentMethod === 'card' ? 'selected' : ''}`} 
                       onClick={() => setFormData({...formData, paymentMethod: 'card'})}>
                    <CreditCard className="payment-icon" />
                    <span>Credit/Debit Card</span>
                  </div>
                  <div className={`payment-method ${formData.paymentMethod === 'paypal' ? 'selected' : ''}`}
                       onClick={() => setFormData({...formData, paymentMethod: 'paypal'})}>
                    <CreditCard className="payment-icon" />
                    <span>PayPal</span>
                  </div>
                  <div className={`payment-method ${formData.paymentMethod === 'bank' ? 'selected' : ''}`}
                       onClick={() => setFormData({...formData, paymentMethod: 'bank'})}>
                    <CreditCard className="payment-icon" />
                    <span>Bank Transfer</span>
                  </div>
                </div>
                
                {formData.paymentMethod && (
                  <div className="payment-details">
                    <h3>Payment Details</h3>
                    <div className="form-grid">
                      <div className="form-field full-width">
                        <label>Card Number *</label>
                        <input type="text" placeholder="1234 5678 9012 3456" />
                      </div>
                      <div className="form-field">
                        <label>Expiry Date *</label>
                        <input type="text" placeholder="MM/YY" />
                      </div>
                      <div className="form-field">
                        <label>CVV *</label>
                        <input type="text" placeholder="123" />
                      </div>
                      <div className="form-field full-width">
                        <label>Cardholder Name *</label>
                        <input type="text" placeholder="John Doe" />
                      </div>
                    </div>
                  </div>
                )}
                
                <div className="form-actions">
                  <button className="btn-secondary" onClick={handleBack}>Back</button>
                  <button className="btn-primary" onClick={handleNext}>Next</button>
                </div>
              </div>
            )}

            {currentStep === 'review' && (
              <div className="form-section">
                <h2>Review & Submit</h2>
                <div className="review-section">
                  <div className="review-card">
                    <h3>Personal Information</h3>
                    <p><strong>Name:</strong> {formData.firstName} {formData.lastName}</p>
                    <p><strong>Email:</strong> {formData.email}</p>
                    <p><strong>Phone:</strong> {formData.phone}</p>
                    <p><strong>Date of Birth:</strong> {formData.dateOfBirth}</p>
                    <p><strong>Nationality:</strong> {formData.nationality}</p>
                    <p><strong>Passport:</strong> {formData.passportNumber}</p>
                  </div>

                  <div className="review-card">
                    <h3>Travel Details</h3>
                    <p><strong>Travel Date:</strong> {formData.travelDate}</p>
                    <p><strong>Return Date:</strong> {formData.returnDate}</p>
                    <p><strong>Destination:</strong> {formData.destination}</p>
                    <p><strong>Purpose:</strong> {formData.purpose}</p>
                  </div>

                  <div className="review-card">
                    <h3>Visa Type</h3>
                    <p className="visa-type-badge">{selectedVisa?.toUpperCase()} VISA</p>
                  </div>
                </div>

                <div className="terms-acceptance">
                  <label>
                    <input type="checkbox" required />
                    <span>I agree to the <a href="/terms">Terms & Conditions</a> and <a href="/privacy">Privacy Policy</a></span>
                  </label>
                </div>

                <div className="form-actions">
                  <button className="btn-secondary" onClick={handleBack}>Back</button>
                  <button className="btn-submit" onClick={handleSubmit}>Submit Application</button>
                </div>
              </div>
            )}
          </div>
        </section>
      </main>
      <Footer />

      {showSuccessModal && (
        <div className="success-modal-overlay" onClick={() => setShowSuccessModal(false)}>
          <div className="success-modal" onClick={(e) => e.stopPropagation()}>
            <div className="success-icon-container">
              <div className="success-checkmark">✓</div>
            </div>
            <h2>Application Submitted Successfully!</h2>
            <p>Your visa application has been received and is being processed.</p>
            <p className="success-subtext">Please await an email from the embassy with further instructions.</p>
            <button className="btn-primary" onClick={() => setShowSuccessModal(false)}>Close</button>
          </div>
        </div>
      )}
    </div>
  );
};

export default Apply;
