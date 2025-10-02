import { Plane, GraduationCap, Briefcase, MapPin, ArrowRight } from 'lucide-react';
import Link from 'next/link';
import './VisaTypes.css';

const visaTypes = [
  {
    icon: Plane,
    title: 'Tourist Visa',
    description: 'Explore new destinations and experience different cultures with our tourist visa services.',
    link: '/visa/tourist',
  },
  {
    icon: GraduationCap,
    title: 'Student Visa',
    description: 'Pursue your academic dreams abroad with comprehensive student visa assistance.',
    link: '/visa/student',
  },
  {
    icon: Briefcase,
    title: 'Work Visa',
    description: 'Advance your career internationally with our work visa application support.',
    link: '/visa/work',
  },
  {
    icon: MapPin,
    title: 'Transit Visa',
    description: 'Seamless transit through international airports with proper documentation.',
    link: '/visa/transit',
  },
];

const VisaTypes = () => {
  return (
    <section className="visa-types-section">
      <div className="section-container">
        <div className="section-header">
          <h2 className="section-title">Visa Services</h2>
          <p className="section-subtitle">
            Choose the visa type that matches your travel purpose
          </p>
        </div>

        <div className="visa-grid">
          {visaTypes.map((visa, index) => (
            <div key={index} className="visa-card">
              <div className="visa-icon-wrapper">
                <visa.icon className="visa-icon" size={40} />
              </div>
              <h3 className="visa-title">{visa.title}</h3>
              <p className="visa-description">{visa.description}</p>
              <Link href={visa.link} className="visa-link">
                <span>Learn More</span>
                <ArrowRight size={18} />
              </Link>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default VisaTypes;
