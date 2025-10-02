import Navbar from './components/Navbar/Navbar';
import HomeSection from './components/HomeSection/HomeSection';
import ParallaxSection from './components/ParallaxSection/ParallaxSection';
import Support from './components/Support/Support';
import VisaTypes from './components/VisaTypes/VisaTypes';
import Testimonials from './components/Testimonials/Testimonials';
import Tracking from './components/Tracking/Tracking';
import Statistics from './components/Statistics/Statistics';
import SponsorsSlider from './components/SponsorsSlider/SponsorsSlider';
import Footer from './components/Footer/Footer';

export default function Page() {
  return (
    <main>
      <Navbar />
      <HomeSection />
      <SponsorsSlider />
      <Statistics />
      <VisaTypes />
      <ParallaxSection />
      <Testimonials />
      <Tracking />
      <Support />
      <Footer />
    </main>
  );
}
