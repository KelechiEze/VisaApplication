import Navbar from '../../components/Navbar/Navbar';
import Footer from '../../components/Footer/Footer';
import Tracking from '../../components/Tracking/Tracking';
import './Support.css';

const Track = () => {
  return (
    <div className="min-h-screen">
      <Navbar />
      <main className="support-page">
        <section className="support-hero">
          <div className="support-hero-content">
            <h1>Track Your Application</h1>
            <p>Check the real-time status of your visa application</p>
          </div>
        </section>

        <Tracking />
      </main>
      <Footer />
    </div>
  );
};

export default Track;