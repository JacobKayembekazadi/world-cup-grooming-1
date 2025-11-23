import React from 'react';
import { Shield, Clock, MapPin, Fingerprint } from 'lucide-react';

const features = [
  {
    icon: MapPin,
    title: "On-Location",
    description: "We travel to your hotel, villa, or training camp. No disruption to your matchday schedule."
  },
  {
    icon: Shield,
    title: "100% Confidential",
    description: "NDAs signed. No photos, no social posts, no fans. Just professional service."
  },
  {
    icon: Clock,
    title: "Reliability",
    description: "Guaranteed availability during tournament weeks. We operate on your timeline."
  },
  {
    icon: Fingerprint,
    title: "Bespoke Styling",
    description: "Master barbers specializing in afro, asian, and european hair textures at the highest level."
  }
];

export const Values: React.FC = () => {
  return (
    <section id="values" className="py-16 md:py-24 bg-gray-900 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        
        {/* Hero Content Section */}
        <div className="grid md:grid-cols-2 gap-12 md:gap-16 items-center mb-16 md:mb-20">
          <div className="order-2 md:order-1">
            <h2 className="font-serif text-3xl md:text-5xl text-white mb-6">
              Precision meets <br />
              <span className="text-gold-500 italic">Privacy.</span>
            </h2>
            <p className="text-gray-400 text-base md:text-lg leading-relaxed mb-8 border-l-2 border-gold-500 pl-6">
              To deliver world-class grooming that keeps athletes looking sharp for media, matchday, and personal appearances — without disrupting their schedule.
            </p>
          </div>
          
          <div className="order-1 md:order-2 grid grid-cols-2 gap-3 md:gap-4 relative">
             <div className="absolute -inset-4 bg-gold-500/10 blur-3xl rounded-full opacity-20"></div>
             <img src="https://picsum.photos/400/500?grayscale" alt="Barber detail" className="rounded-lg opacity-90 md:opacity-80 hover:opacity-100 transition-opacity duration-500 z-10" />
             <img src="https://picsum.photos/400/500?grayscale&blur=1" alt="Tools detail" className="rounded-lg opacity-80 md:opacity-60 hover:opacity-100 transition-opacity duration-500 mt-8 md:mt-12 z-10" />
          </div>
        </div>

        {/* Mobile: Horizontal Scroll | Desktop: Grid */}
        <div className="flex overflow-x-auto snap-x snap-mandatory gap-4 pb-8 -mx-6 px-6 md:grid md:grid-cols-4 md:gap-8 md:overflow-visible md:pb-0 md:px-0 no-scrollbar">
          {features.map((feature, idx) => (
            <div key={idx} className="min-w-[280px] md:min-w-0 snap-center bg-black p-6 md:p-8 rounded-xl border border-white/5 hover:border-gold-500/50 transition-all duration-300 group hover:-translate-y-1">
              <feature.icon className="text-white mb-4 md:mb-6 group-hover:text-gold-500 transition-colors" size={28} strokeWidth={1.5} />
              <h3 className="text-lg md:text-xl font-serif text-white mb-2 md:mb-3">{feature.title}</h3>
              <p className="text-gray-500 text-sm leading-relaxed">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};