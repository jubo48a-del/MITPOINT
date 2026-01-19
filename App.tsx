
import React, { useEffect, useState } from 'react';
import CalligraphyBackground from './components/CalligraphyBackground';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import ServicesGrid from './components/ServicesGrid';
import Footer from './components/Footer';

function App() {
  const [isDarkMode, setIsDarkMode] = useState(true);

  useEffect(() => {
    document.documentElement.classList.toggle('dark', isDarkMode);
  }, [isDarkMode]);

  const toggleTheme = () => setIsDarkMode(!isDarkMode);

  return (
    <div className={`relative min-h-screen transition-colors duration-1000 ${isDarkMode ? 'dark' : ''}`}>
      {/* Background with parallax & theme-aware glows */}
      <CalligraphyBackground isDarkMode={isDarkMode} />

      {/* Main Content Area */}
      <main className="relative z-10">
        <Navbar toggleTheme={toggleTheme} isDarkMode={isDarkMode} />
        <Hero />
        <ServicesGrid />
        <Footer />
      </main>

      {/* Floating Call Overlay for Mobile */}
      <div className="fixed bottom-6 right-6 z-50 md:hidden flex flex-col gap-4">
        <a 
          href="tel:০১৮৬০০২৪৫৯২" 
          className="w-14 h-14 bg-emerald-600 rounded-full flex items-center justify-center shadow-2xl shadow-emerald-500/40 animate-bounce text-white"
        >
          <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
          </svg>
        </a>
      </div>
    </div>
  );
}

export default App;
