
import React from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import About from './components/About';
import Features from './components/Features';
import Programs from './components/Programs';
import Gallery from './components/Gallery';
import Footer from './components/Footer';

const App: React.FC = () => {
  return (
    <div className="bg-slate-50 text-gray-800 antialiased">
      <Header />
      <main>
        <Hero />
        <About />
        <Features />
        <Programs />
        <Gallery />
      </main>
      <Footer />
    </div>
  );
};

export default App;
