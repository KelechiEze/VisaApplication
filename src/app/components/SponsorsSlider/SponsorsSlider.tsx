import './SponsorsSlider.css';

const SponsorsSlider = () => {
  const sponsors = [
    "GLOBAL TRAVEL",
    "EMBASSY CONNECT",
    "VISA EXPRESS",
    "WORLD PASSPORT",
    "SECURE DOCS",
    "TRAVEL SAFE",
    "QUICK VISA",
    "DOCUMENT PRO"
  ];

  return (
    <section className="sponsors-section">
      <div className="sponsors-container">
        <h2>Trusted By Leading Organizations</h2>
        <div className="sponsors-track">
          <div className="sponsors-slider">
            {[...sponsors, ...sponsors].map((sponsor, index) => (
              <div key={index} className="sponsor-item">
                {sponsor}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default SponsorsSlider;
