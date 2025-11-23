import React from 'react';
import { FileCheck, ShieldCheck, UserCheck, Star } from 'lucide-react';

const steps = [
  {
    number: "01",
    title: "Reservation",
    icon: FileCheck,
    description: "Submit your inquiry via our secure concierge form. We verify availability for your specific matchday schedule."
  },
  {
    number: "02",
    title: "Security Clearance",
    icon: ShieldCheck,
    description: "Our team signs NDAs and submits ID for federation approval. We coordinate directly with team security officers."
  },
  {
    number: "03",
    title: "The Arrival",
    icon: UserCheck,
    description: "Your barber arrives 15 minutes prior to appointment time with a fully self-contained mobile grooming station."
  },
  {
    number: "04",
    title: "Match Ready",
    icon: Star,
    description: "A precision service concludes with a hot towel finish. You step onto the pitch looking world-class."
  }
];

export const Process: React.FC = () => {
  return (
    <section className="py-20 md:py-32 bg-black relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute left-0 top-1/4 w-96 h-96 bg-gold-500/5 rounded-full blur-[100px] pointer-events-none"></div>
      
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="text-center mb-16 md:mb-24">
          <span className="text-gold-500 text-xs tracking-[0.3em] uppercase font-bold mb-4 block">The Protocol</span>
          <h2 className="font-serif text-3xl md:text-5xl text-white">Seamless Execution</h2>
        </div>

        <div className="grid md:grid-cols-4 gap-8 md:gap-4 relative">
          {/* Connector Line (Desktop) */}
          <div className="hidden md:block absolute top-12 left-0 w-full h-px bg-gradient-to-r from-transparent via-white/20 to-transparent"></div>

          {steps.map((step, idx) => (
            <div key={idx} className="relative group">
              {/* Step Number Badge */}
              <div className="w-24 h-24 mx-auto bg-black border border-white/10 rounded-full flex items-center justify-center relative z-10 group-hover:border-gold-500 transition-colors duration-500 mb-8 shadow-[0_0_30px_rgba(0,0,0,1)]">
                <span className="font-serif text-3xl text-white/30 group-hover:text-gold-500 transition-colors duration-300">{step.number}</span>
                <step.icon className="absolute top-0 right-0 p-1.5 bg-gray-900 rounded-full text-gold-500 border border-black transform translate-x-1 -translate-y-1 w-8 h-8 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              </div>
              
              <div className="text-center px-4">
                <h3 className="text-xl text-white font-serif mb-4 group-hover:text-gold-500 transition-colors duration-300">{step.title}</h3>
                <p className="text-gray-500 text-sm leading-relaxed">{step.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};