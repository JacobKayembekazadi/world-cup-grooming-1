import React from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { Values } from './components/Values';
import { Process } from './components/Process';
import { Services } from './components/Services';
import { Gallery } from './components/Gallery';
import { Testimonials } from './components/Testimonials';
import { FAQ } from './components/FAQ';
import { BookingForm } from './components/BookingForm';
import { Footer } from './components/Footer';

function App() {
  return (
    <div className="bg-black min-h-screen text-white antialiased selection:bg-gold-500 selection:text-black">
      <Navbar />
      <main>
        <Hero />
        <Values />
        <Services />
        <Process />
        <Gallery />
        <Testimonials />
        <FAQ />
        <BookingForm />
      </main>
      <Footer />
    </div>
  );
}

export default App;