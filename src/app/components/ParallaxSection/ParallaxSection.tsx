import './ParallaxSection.css';
import { Shield, Clock, Globe, Award } from 'lucide-react';

const ParallaxSection = () => {
  return (
    <section className="parallax-section">
      <div className="parallax-overlay" />
      <div className="parallax-content">
        <h2>Trusted Visa Services Worldwide</h2>
        <p>Your journey begins with confidence and security</p>
        
        <div className="parallax-features">
          <div className="feature-item">
            <Shield size={48} />
            <h3>Secure Process</h3>
            <p>Bank-level encryption for all your documents</p>
          </div>
          
          <div className="feature-item">
            <Clock size={48} />
            <h3>Fast Processing</h3>
            <p>Expedited options available for urgent travel</p>
          </div>
          
          <div className="feature-item">
            <Globe size={48} />
            <h3>Global Reach</h3>
            <p>Supporting 150+ countries worldwide</p>
          </div>
          
          <div className="feature-item">
            <Award size={48} />
            <h3>95% Success Rate</h3>
            <p>Proven track record of approved applications</p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ParallaxSection;
