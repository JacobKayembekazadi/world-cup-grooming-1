import React from 'react';
import { Quote } from 'lucide-react';

const testimonials = [
  {
    quote: "The only team we trust during tournament weeks. Privacy is absolute, cuts are elite.",
    role: "National Team Captain",
    region: "Europe",
    color: "from-blue-900/20"
  },
  {
    quote: "Logistics were flawless. They navigated team hotel security without a single issue.",
    role: "Federation Liaison",
    region: "South America",
    color: "from-yellow-900/20"
  },
  {
    quote: "My players need to feel confident before stepping on the pitch. WCGS delivers that edge.",
    role: "Head Coach",
    region: "Africa",
    color: "from-green-900/20"
  }
];

export const Testimonials: React.FC = () => {
  return (
    <section className="py-20 md:py-32 bg-gray-950 border-t border-white/5">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
          <div>
             <h2 className="font-serif text-3xl md:text-5xl text-white mb-4">Elite Endorsements</h2>
             <p className="text-gray-400 max-w-lg">Trusted by the world's highest-performing athletes and federations.</p>
          </div>
          <div className="text-right hidden md:block">
            <p className="text-xs text-gold-500 tracking-widest uppercase">100% Verified Reviews</p>
          </div>
        </div>

        <div className="grid md:grid-cols-3 gap-6 md:gap-8">
          {testimonials.map((t, i) => (
            <div key={i} className="bg-black p-8 md:p-12 border border-white/5 relative group hover:-translate-y-2 transition-transform duration-500 rounded-sm overflow-hidden">
              {/* Subtle gradient glow based on region */}
              <div className={`absolute top-0 right-0 w-64 h-64 bg-gradient-radial ${t.color} to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none`}></div>
              
              <Quote className="text-gray-800 mb-8 w-12 h-12 group-hover:text-gold-500 transition-colors duration-500" />
              
              <p className="text-gray-300 text-lg md:text-xl font-light italic leading-relaxed mb-8 relative z-10">
                "{t.quote}"
              </p>
              
              <div className="flex items-center gap-4 border-t border-white/5 pt-6">
                <div className="w-10 h-10 bg-gray-900 rounded-full flex items-center justify-center text-xs font-bold text-gray-500">
                  {t.role.charAt(0)}
                </div>
                <div>
                  <p className="text-white text-sm font-medium tracking-wide">{t.role}</p>
                  <p className="text-gray-600 text-xs uppercase tracking-wider">{t.region}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};