import React from 'react';

const services = [
  {
    title: "The Matchday Cut",
    description: "Precision fade, scissor work, and styling designed to last through 90 minutes plus extra time.",
    price: "From $150"
  },
  {
    title: "Beard Sculpture",
    description: "Hot towel treatment, straight razor lining, and oil treatment for a camera-ready finish.",
    price: "From $80"
  },
  {
    title: "Full Delegation Package",
    description: "Reserved half-day or full-day booking for the entire squad and staff.",
    price: "Inquire"
  }
];

export const Services: React.FC = () => {
  return (
    <section id="services" className="py-16 md:py-24 bg-black">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-end mb-12 md:mb-16">
          <div className="max-w-md">
            <h2 className="font-serif text-3xl md:text-4xl text-white mb-3 md:mb-4">Service Menu</h2>
            <p className="text-gray-400 text-sm md:text-base">Curated for the modern athlete. <br className="md:hidden"/>Uncompromising quality.</p>
          </div>
          <button className="hidden md:block text-gold-500 border-b border-gold-500 pb-1 hover:text-white hover:border-white transition-all">
            Download PDF Menu
          </button>
        </div>

        {/* Mobile: Horizontal Swipe | Desktop: Grid */}
        <div className="flex overflow-x-auto snap-x snap-mandatory gap-4 pb-8 -mx-6 px-6 md:grid md:grid-cols-3 md:gap-8 md:overflow-visible md:pb-0 md:px-0 no-scrollbar">
          {services.map((service, idx) => (
            <div key={idx} className="min-w-[85vw] md:min-w-0 snap-center bg-gray-900/40 p-8 md:p-10 rounded-lg border border-white/5 hover:bg-gray-900/80 transition-colors duration-300 group relative overflow-hidden">
              <div className="absolute top-0 left-0 w-1 h-full bg-gold-500 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              <div className="h-px w-12 bg-gold-500 mb-6 md:mb-8 group-hover:w-full transition-all duration-500"></div>
              
              <h3 className="font-serif text-2xl text-white mb-3 md:mb-4">{service.title}</h3>
              <p className="text-gray-400 mb-6 md:mb-8 h-auto md:h-20 text-sm md:text-base leading-relaxed">{service.description}</p>
              
              <div className="flex items-center justify-between mt-auto">
                <span className="text-white font-mono text-sm tracking-wider">{service.price}</span>
                <span className="w-8 h-8 rounded-full border border-white/20 flex items-center justify-center text-white/50 group-hover:bg-gold-500 group-hover:text-black group-hover:border-gold-500 transition-all">
                  +
                </span>
              </div>
            </div>
          ))}
        </div>
        
        <div className="mt-6 md:hidden text-center">
            <button className="text-gold-500 text-sm border-b border-gold-500 pb-1">
                View Full PDF Menu
            </button>
        </div>
      </div>
    </section>
  );
};