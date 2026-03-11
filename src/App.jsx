import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Resume from './components/Resume';
import Contact from './components/Contact';

function App() {
  return (
    <div className="app">
      <Navbar />
      <main>
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Resume />
        <Contact />
      </main>
      <footer className="footer section-padding">
        <div className="footer-content">
          <p>© {new Date().getFullYear()} Karimubi. All rights reserved.</p>
          <p>Built with React & Passion for Sustainability.</p>
        </div>
      </footer>

      <style jsx>{`
        .footer {
          text-align: center;
          border-top: 1px solid var(--glass-border);
          padding-top: 50px;
          padding-bottom: 50px;
          color: var(--text-muted);
          font-size: 0.9rem;
        }
        .footer-content p {
          margin-bottom: 5px;
        }
      `}</style>
    </div>
  );
}

export default App;
