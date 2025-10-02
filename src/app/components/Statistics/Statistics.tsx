'use client';

import { useEffect, useState } from 'react';
import './Statistics.css';
import { Users, FileCheck, Globe, TrendingUp } from 'lucide-react';

const Statistics = () => {
  const [counts, setCounts] = useState({
    applications: 0,
    success: 0,
    countries: 0,
    satisfaction: 0
  });

  useEffect(() => {
    const targets = {
      applications: 250000,
      success: 94,
      countries: 150,
      satisfaction: 98
    };

    const duration = 2000;
    const steps = 60;
    const interval = duration / steps;

    let step = 0;
    const timer = setInterval(() => {
      step++;
      const progress = step / steps;
      
      setCounts({
        applications: Math.floor(targets.applications * progress),
        success: Math.floor(targets.success * progress),
        countries: Math.floor(targets.countries * progress),
        satisfaction: Math.floor(targets.satisfaction * progress)
      });

      if (step >= steps) {
        setCounts(targets);
        clearInterval(timer);
      }
    }, interval);

    return () => clearInterval(timer);
  }, []);

  return (
    <section className="statistics-section">
      <div className="statistics-container">
        <h2>Our Track Record Speaks For Itself</h2>
        <p className="statistics-subtitle">Helping thousands achieve their travel dreams every year</p>
        
        <div className="statistics-grid">
          <div className="stat-card">
            <Users className="stat-icon" />
            <div className="stat-number">{counts.applications.toLocaleString()}+</div>
            <div className="stat-label">Applications Processed</div>
          </div>

          <div className="stat-card">
            <FileCheck className="stat-icon" />
            <div className="stat-number">{counts.success}%</div>
            <div className="stat-label">Success Rate</div>
          </div>

          <div className="stat-card">
            <Globe className="stat-icon" />
            <div className="stat-number">{counts.countries}+</div>
            <div className="stat-label">Countries Supported</div>
          </div>

          <div className="stat-card">
            <TrendingUp className="stat-icon" />
            <div className="stat-number">{counts.satisfaction}%</div>
            <div className="stat-label">Client Satisfaction</div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Statistics;
