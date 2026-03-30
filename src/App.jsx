import React from 'react';
import './App.css';
import './styles/global.css';

import Header from './components/Header';
import Hero from './sections/Hero';
import Trust from './sections/Trust';
import Diferenciais from './sections/Diferenciais';
import Sobre from './sections/Sobre';
import Galeria from './sections/Galeria';
import Contato from './sections/Contato';
import CtaFinal from './sections/CtaFinal';
import Footer from './components/Footer';
import WhatsAppButton from './components/WhatsAppButton';

function App() {
  return (
    <div className="app-container">
      <Header />
      <main>
        <Hero />
        <Trust />
        <Diferenciais />
        <Sobre />
        <Galeria />
        <Contato />
        <CtaFinal />
      </main>
      <Footer />
      <WhatsAppButton />
    </div>
  );
}

export default App;