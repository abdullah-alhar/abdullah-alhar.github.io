import { MotionConfig } from 'framer-motion';
import About from './components/About';
import Awards from './components/Awards';
import Contact from './components/Contact';
import CustomCursor from './components/CustomCursor';
import Footer from './components/Footer';
import Hero from './components/Hero';
import Navbar from './components/Navbar';
import Ticker from './components/Ticker';
import Work from './components/Work';

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <div id="top">
        <CustomCursor />

        <a className="skip-link" href="#main">
          Skip to content
        </a>

        <Navbar />

        <main id="main" tabIndex={-1}>
          <Hero />
          <Ticker />
          <Work />
          <About />
          <Awards />
          <Contact />
        </main>

        <Footer />
      </div>
    </MotionConfig>
  );
}
