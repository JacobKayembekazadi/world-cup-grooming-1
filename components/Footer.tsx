import React from 'react';
import { Instagram, Mail, ArrowUpRight, ShieldCheck } from 'lucide-react';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-black pt-24 pb-12 border-t border-white/10 relative overflow-hidden">
      {/* Background large text watermark */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none opacity-[0.03]">
         <span className="text-[20vw] font-serif font-bold text-white leading-none -translate-y-10 block">WCGS</span>
      </div>

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        
        {/* Top Section: CTA */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end border-b border-white/10 pb-16 mb-16">
           <div className="max-w-2xl">
             <h2 className="font-serif text-4xl md:text-7xl text-white mb-6 leading-[0.9]">
               Ready to look <br/>
               <span className="text-gray-500">World Class?</span>
             </h2>
           </div>
           <div className="mt-8 md:mt-0">
             <a 
               href="#booking" 
               className="group flex items-center gap-4 text-white text-xl md:text-2xl font-light hover:text-gold-500 transition-colors"
             >
               Book Appointment
               <span className="w-12 h-12 rounded-full border border-white/30 flex items-center justify-center group-hover:bg-gold-500 group-hover:border-gold-500 group-hover:text-black transition-all duration-300">
                 <ArrowUpRight size={20} />
               </span>
             </a>
           </div>
        </div>

        {/* Middle Section: Links */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 md:gap-8 mb-20">
          <div className="space-y-6">
            <a href="#" className="font-serif text-2xl font-bold text-white block">
              WC<span className="text-gold-500">GS</span>
            </a>
            <p className="text-gray-500 text-sm leading-relaxed max-w-xs">
              The premier on-location grooming concierge for the 2026 World Cup. Privacy, precision, and perfection delivered to your door.
            </p>
          </div>

          <div>
            <h4 className="text-white font-medium mb-6 uppercase tracking-widest text-xs">Sitemap</h4>
            <ul className="space-y-4">
              {['Experience', 'Services', 'The Protocol', 'Gallery', 'FAQ'].map(item => (
                 <li key={item}>
                   <a href={`#${item.toLowerCase().replace(' ', '-')}`} className="text-gray-500 hover:text-gold-500 transition-colors text-sm">{item}</a>
                 </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-white font-medium mb-6 uppercase tracking-widest text-xs">Legal</h4>
            <ul className="space-y-4">
              <li><a href="#" className="text-gray-500 hover:text-white transition-colors text-sm">Privacy Policy</a></li>
              <li><a href="#" className="text-gray-500 hover:text-white transition-colors text-sm">Terms of Service</a></li>
              <li><a href="#" className="text-gray-500 hover:text-white transition-colors text-sm">Concierge Agreement</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-medium mb-6 uppercase tracking-widest text-xs">Connect</h4>
            <div className="flex gap-4 mb-6">
              <a href="#" className="w-10 h-10 rounded-full bg-gray-900 flex items-center justify-center text-gray-400 hover:bg-gold-500 hover:text-black transition-all duration-300">
                <Instagram size={18} />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-gray-900 flex items-center justify-center text-gray-400 hover:bg-gold-500 hover:text-black transition-all duration-300">
                <Mail size={18} />
              </a>
            </div>
            <div className="flex items-center gap-2 text-gray-600 text-xs">
              <ShieldCheck size={14} />
              <span>Secure SSL Encrypted Booking</span>
            </div>
          </div>
        </div>

        {/* Bottom Section */}
        <div className="flex flex-col md:flex-row justify-between items-center text-xs text-gray-600 border-t border-white/5 pt-8">
          <p>© 2026 World Cup Grooming Suite. All Rights Reserved.</p>
          <p className="mt-2 md:mt-0">Designed for the Elite.</p>
        </div>
      </div>
    </footer>
  );
};