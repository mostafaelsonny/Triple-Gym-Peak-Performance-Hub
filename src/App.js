import React, { useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import { HelmetProvider } from 'react-helmet-async';
import Navbar from './components/layout/Navbar';
import Footer from './components/layout/Footer';
import HomePage from './pages/HomePage';
import AboutPage from './pages/AboutPage';
import MembershipsPage from './pages/MembershipsPage';
import LocationsPage from './pages/LocationsPage';
import ProgramsPage from './pages/ProgramsPage';
import FranchisePage from './pages/FranchisePage';
import ContactPage from './pages/ContactPage';
import './index.css';

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}

function App() {
  return (
    <HelmetProvider>
      <Router>
        <ScrollToTop />
        <Navbar />
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/memberships" element={<MembershipsPage />} />
          <Route path="/locations" element={<LocationsPage />} />
          <Route path="/programs" element={<ProgramsPage />} />
          <Route path="/franchise" element={<FranchisePage />} />
          <Route path="/contact" element={<ContactPage />} />
        </Routes>
        <Footer />
      </Router>
    </HelmetProvider>
  );
}

export default App;
