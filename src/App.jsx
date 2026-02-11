import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Header from './components/Header/Header';
import Footer from './components/Footer/Footer';
import HomePage from './pages/HomePage/HomePage';
import AboutPage from './pages/AboutPage/AboutPage';
import ProgramsPage from './pages/ProgramsPage/ProgramsPage';
import CareerPage from './pages/CareerPage/CareerPage';
import ContactPage from './pages/ContactPage/ContactPage';
import RegistrationModal from './components/RegistrationModal/RegistrationModal';
import './App.css';

function App() {
  const [isRegistrationOpen, setIsRegistrationOpen] = useState(false);

  return (
    <Router>
      <div className="App">
        <Header onRegisterClick={() => setIsRegistrationOpen(true)} />
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/programs" element={<ProgramsPage />} />
          <Route path="/career" element={<CareerPage />} />
          <Route path="/contact" element={<ContactPage />} />
        </Routes>
        <Footer />
        <RegistrationModal 
          isOpen={isRegistrationOpen} 
          onClose={() => setIsRegistrationOpen(false)} 
        />
      </div>
    </Router>
  );
}

export default App;
