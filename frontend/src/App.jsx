import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import Analyzer from './pages/Analyzer';
import JobMatcher from './pages/JobMatcher';
import LinkedInAnalyzer from './pages/LinkedInAnalyzer';

function App() {
  return (
    <Router>
      <div className="min-h-screen flex flex-col">
        <Navbar />
        <main className="flex-1 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/analyzer" element={<Analyzer />} />
            <Route path="/job-match" element={<JobMatcher />} />
            <Route path="/linkedin" element={<LinkedInAnalyzer />} />
          </Routes>
        </main>
      </div>
    </Router>
  );
}

export default App;
