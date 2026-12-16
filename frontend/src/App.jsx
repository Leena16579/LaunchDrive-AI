import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import LandingPage from './pages/LandingPage';
import ShowroomPage from './pages/ShowroomPage';
import GeneratorPage from './pages/GeneratorPage';
import CampaignsPage from './pages/CampaignsPage';
import AboutPage from './pages/AboutPage';

export default function App() {
  return (
    <Router>
      <div style={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}>
        <Navbar />
        <main style={{ flex: 1 }}>
          <Routes>
            <Route path="/" element={<LandingPage />} />
            <Route path="/showroom" element={<ShowroomPage />} />
            <Route path="/generate" element={<GeneratorPage />} />
            <Route path="/campaigns" element={<CampaignsPage />} />
            <Route path="/about" element={<AboutPage />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </Router>
  );
}
