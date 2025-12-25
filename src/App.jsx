import { Routes, Route, BrowserRouter as Router } from 'react-router-dom';

import Navbar from './components/Navbar';
import Hero from './components/HeroSection';
import Consultation from './components/Consultation';
import Specialite from './components/Specialite';
import ContactSection from './components/Contact';
import AnimatedIntro from './components/Intro';
import Map from './components/Map'
import Footer from './components/Footer';
import { LanguageProvider } from "./Contexts/languageContext";



function App() {


  return (
    <LanguageProvider>
  <Router>
    <Navbar />  {/* always visible on top */}
    <Routes>
      <Route
        path="/"
        element={
          <>
            <AnimatedIntro />
            <Hero />
            <Consultation />
            <Specialite />
            <Map />
            {/* <ContactSection /> */}
            <Footer />
          </>
        }
      />
      {/* other routes if any */}
    </Routes>
  </Router>
</LanguageProvider>

  );
}

export default App;