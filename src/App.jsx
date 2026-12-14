import { MotionConfig } from 'framer-motion';
import Navbar from './components/Navbar';
import Background from './components/Background';
import Footer from './components/Footer';
import WhatsAppButton from './components/WhatsAppButton';
import Hero from './sections/Hero';
import About from './sections/About';
import Skills from './sections/Skills';
import Projects from './sections/Projects';
import Experience from './sections/Experience';
import Education from './sections/Education';
import Training from './sections/Training';
import Certifications from './sections/Certifications';
import Contact from './sections/Contact';
import { useTheme } from './hooks/useTheme';

export default function App() {
  const { theme, toggle } = useTheme();
  return (
    // reducedMotion="user" disables transform animations for people who ask for less motion.
    <MotionConfig reducedMotion="user">
      <Background />
      <Navbar theme={theme} onToggleTheme={toggle} />
      <main id="main" tabIndex={-1} className="outline-none">
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Experience />
        <Education />
        <Training />
        <Certifications />
        <Contact />
      </main>
      <Footer />
      <WhatsAppButton />
    </MotionConfig>
  );
}
