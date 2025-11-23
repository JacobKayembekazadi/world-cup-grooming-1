import React from 'react';
import { ChevronDown, Star } from 'lucide-react';
import { Button } from './Button';

export const Hero: React.FC = () => {
  return (
    <section className="relative min-h-[100dvh] flex items-center justify-center overflow-hidden bg-black">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <img 
          src="https://picsum.photos/1920/1080?grayscale&blur=2" 
          alt="Athlete Grooming" 
          className="w-full h-full object-cover opacity-40 scale-105 animate-[pulse_10s_ease-in-out_infinite]"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/80 via-black/40 to-black"></div>
        {/* Grain Overlay */}
        <div className="absolute inset-0 bg-noise opacity-10 mix-blend-overlay"></div>
      </div>

      <div className="relative z-10 max-w-5xl mx-auto px-6 text-center mt-10 md:mt-0">
        {/* Trust Badge */}
        <div className="flex items-center justify-center gap-2 mb-6 md:mb-8 animate-[fadeIn_1.2s_ease-out]">
          <div className="flex text-gold-500">
            <Star size={14} fill="currentColor" />
            <Star size={14} fill="currentColor" />
            <Star size={14} fill="currentColor" />
            <Star size={14} fill="currentColor" />
            <Star size={14} fill="currentColor" />
          </div>
          <span className="text-gray-400 text-[10px] md:text-xs tracking-[0.2em] uppercase font-medium">World Cup 2026 Ready</span>
        </div>

        {/* Headline */}
        <h1 className="font-serif text-4xl sm:text-6xl md:text-7xl lg:text-8xl font-bold text-white leading-[1.1] tracking-tight mb-6 md:mb-8 drop-shadow-2xl animate-[slideUp_0.8s_ease-out]">
          The Grooming Suite <br/>
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-white via-gray-200 to-gray-500 italic font-light">Comes to You.</span>
        </h1>

        {/* Subhead */}
        <p className="font-sans text-base md:text-xl text-gray-300 max-w-2xl mx-auto leading-relaxed mb-8 md:mb-12 font-light px-4 md:px-0 animate-[slideUp_1s_ease-out_0.2s_both]">
          The only security-cleared grooming concierge for national teams. 
          <span className="text-white font-medium block mt-2">Privacy and precision delivered directly to your suite.</span>
        </p>

        {/* CTAs */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center w-full max-w-xs sm:max-w-none mx-auto animate-[slideUp_1.2s_ease-out_0.4s_both]">
          <Button 
            fullWidth 
            className="sm:w-auto min-w-[180px]" 
            onClick={() => {
              const element = document.getElementById('booking');
              if (element) {
                element.scrollIntoView({ behavior: 'smooth' });
              }
            }}
          >
            Request Priority Access
          </Button>
          <Button 
            variant="ghost" 
            fullWidth 
            className="sm:w-auto min-w-[180px]" 
            onClick={() => {
              const element = document.getElementById('services');
              if (element) {
                element.scrollIntoView({ behavior: 'smooth' });
              }
            }}
          >
            View Service Menu
          </Button>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div 
        className="absolute bottom-6 left-1/2 -translate-x-1/2 animate-bounce text-gray-500 hover:text-white transition-colors cursor-pointer" 
        onClick={() => {
          const element = document.getElementById('values');
          if (element) {
            element.scrollIntoView({ behavior: 'smooth' });
          }
        }}
      >
        <ChevronDown size={24} strokeWidth={1} />
      </div>
    </section>
  );
};