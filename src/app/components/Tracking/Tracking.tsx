'use client';
import { useState } from 'react';
import { Search, CheckCircle2, Clock, FileCheck, AlertCircle } from 'lucide-react';
import './Tracking.css';

const statusSteps = [
  { id: 1, label: 'Submitted', icon: FileCheck },
  { id: 2, label: 'Under Review', icon: Clock },
  { id: 3, label: 'Processing', icon: Clock },
  { id: 4, label: 'Approved', icon: CheckCircle2 },
];

const Tracking = () => {
  const [applicationId, setApplicationId] = useState('');
  const [currentStatus, setCurrentStatus] = useState<number | null>(null);
  const [isSearching, setIsSearching] = useState(false);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (applicationId.trim()) {
      setIsSearching(true);
      setTimeout(() => {
        setCurrentStatus(2);
        setIsSearching(false);
      }, 1500);
    }
  };

  return (
    <section className="tracking-section">
      <div className="tracking-container">
        <div className="section-header">
          <h2 className="section-title">Track Your Application</h2>
          <p className="section-subtitle">
            Enter your application ID to check the status
          </p>
        </div>

        <form className="tracking-form" onSubmit={handleSearch}>
          <div className="search-wrapper">
            <input
              type="text"
              placeholder="Enter Application ID (e.g., VIS2025001234)"
              value={applicationId}
              onChange={(e) => setApplicationId(e.target.value)}
              className="tracking-input"
            />
            <button type="submit" className="search-button" disabled={isSearching}>
              {isSearching ? (
                <div className="spinner" />
              ) : (
                <>
                  <Search size={20} />
                  <span>Track</span>
                </>
              )}
            </button>
          </div>
        </form>

        {currentStatus !== null && (
          <div className="status-container">
            <div className="status-header">
              <AlertCircle className="status-alert-icon" size={24} />
              <h3>Application Status</h3>
            </div>

            <div className="status-tracker">
              {statusSteps.map((step, index) => {
                const Icon = step.icon;
                const isComplete = step.id <= currentStatus;
                const isCurrent = step.id === currentStatus;

                return (
                  <div key={step.id} className="status-step">
                    <div className={`step-indicator ${isComplete ? 'complete' : ''} ${isCurrent ? 'current' : ''}`}>
                      <Icon size={24} />
                    </div>
                    <div className="step-label">{step.label}</div>
                    {index < statusSteps.length - 1 && (
                      <div className={`step-line ${isComplete ? 'complete' : ''}`} />
                    )}
                  </div>
                );
              })}
            </div>

            <div className="status-info">
              <p>
                <strong>Application ID:</strong> {applicationId}
              </p>
              <p>
                <strong>Current Status:</strong> {statusSteps[currentStatus - 1].label}
              </p>
              <p>
                <strong>Estimated Completion:</strong> 5-7 business days
              </p>
            </div>
          </div>
        )}
      </div>
    </section>
  );
};

export default Tracking;
