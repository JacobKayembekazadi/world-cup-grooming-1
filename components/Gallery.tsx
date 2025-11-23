import React from 'react';

const galleryItems = [
  {
    id: 1,
    url: 'https://images.unsplash.com/photo-1585747860715-2ba37e788b70?q=80&w=2074&auto=format&fit=crop',
    title: 'Precision Styling',
    category: 'The Craft',
    className: 'md:col-span-2 md:row-span-2'
  },
  {
    id: 2,
    url: 'https://images.unsplash.com/photo-1503951914875-452162b7f30a?q=80&w=2070&auto=format&fit=crop',
    title: 'Matchday Focus',
    category: 'Preparation',
    className: 'md:col-span-1 md:row-span-1'
  },
  {
    id: 3,
    url: 'https://images.unsplash.com/photo-1605296867304-46d5465a13f1?q=80&w=2070&auto=format&fit=crop',
    title: 'Elite Standards',
    category: 'Lifestyle',
    className: 'md:col-span-1 md:row-span-2'
  },
  {
    id: 4,
    url: 'https://images.unsplash.com/photo-1621605815971-fbc98d665033?q=80&w=2070&auto=format&fit=crop',
    title: 'Premium Tools',
    category: 'Details',
    className: 'md:col-span-1 md:row-span-1'
  }
];

export const Gallery: React.FC = () => {
  return (
    <section id="gallery" className="bg-black py-16 md:py-24 border-t border-white/5 relative overflow-hidden">
      {/* Background Ambience */}
      <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-radial from-white/5 to-transparent opacity-20 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        
        {/* Header */}
        <div className="flex flex-col md:flex-row justify-between items-end mb-12 md:mb-16">
          <div className="max-w-2xl">
             <div className="flex items-center gap-3 mb-3 md:mb-4 animate-[fadeIn_1s_ease-out]">
               <div className="h-px w-8 md:w-12 bg-gold-500"></div>
               <span className="text-gold-500 text-[10px] md:text-xs tracking-[0.3em] uppercase font-semibold">The Portfolio</span>
             </div>
             <h2 className="font-serif text-3xl md:text-6xl text-white leading-tight">
               Visual <span className="italic text-gray-600">Excellence</span>
             </h2>
          </div>
          
          <div className="hidden md:flex flex-col items-end text-right">
            <p className="text-gray-400 max-w-xs text-sm leading-relaxed mb-4">
              A curated look into the routine of world-class athletes. Where preparation meets perfection.
            </p>
            <div className="flex gap-2">
               <span className="w-2 h-2 rounded-full bg-gold-500"></span>
               <span className="w-2 h-2 rounded-full bg-gray-800"></span>
               <span className="w-2 h-2 rounded-full bg-gray-800"></span>
            </div>
          </div>
        </div>

        {/* Mobile: Horizontal Carousel | Desktop: Bento Grid */}
        <div className="flex md:grid overflow-x-auto snap-x snap-mandatory md:overflow-visible gap-4 pb-8 md:pb-0 -mx-6 px-6 md:px-0 md:grid-cols-4 md:gap-6 auto-rows-auto md:grid-flow-row-dense no-scrollbar">
          {galleryItems.map((item) => (
            <div 
              key={item.id} 
              className={`
                flex-shrink-0 snap-center
                w-[85vw] h-[400px] md:w-auto md:h-auto md:min-h-[300px]
                relative group overflow-hidden rounded-sm cursor-pointer border border-white/5 hover:border-gold-500/30 transition-colors duration-500 
                ${item.className}
              `}
            >
              <div className="absolute inset-0 bg-gray-900 animate-pulse md:hidden" />
              
              <img 
                src={item.url} 
                alt={item.title} 
                className="w-full h-full object-cover transition-transform duration-1000 ease-out md:group-hover:scale-110 opacity-90 md:opacity-70 md:group-hover:opacity-100 md:grayscale md:group-hover:grayscale-0"
              />
              
              {/* Gradient Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent opacity-80 md:opacity-60 md:group-hover:opacity-80 transition-opacity duration-500" />
              
              {/* Text Content */}
              <div className="absolute inset-0 flex flex-col justify-end p-6 md:p-8 md:translate-y-4 md:group-hover:translate-y-0 transition-transform duration-500">
                 <div className="overflow-hidden">
                   <span className="text-gold-500 text-[10px] md:text-xs tracking-widest uppercase mb-2 block transform md:translate-y-full md:group-hover:translate-y-0 transition-transform duration-500 delay-100">
                     {item.category}
                   </span>
                 </div>
                 <h3 className="text-white font-serif text-2xl md:text-3xl transform md:translate-y-full md:group-hover:translate-y-0 transition-transform duration-500 delay-75">
                   {item.title}
                 </h3>
                 
                 {/* Decorative Line (Desktop Only) */}
                 <div className="hidden md:block w-0 group-hover:w-full h-px bg-white/20 mt-6 transition-all duration-700 delay-200"></div>
              </div>

              {/* Luxury Corner Accents (Desktop Only) */}
              <div className="hidden md:block absolute top-6 right-6 w-3 h-3 border-t border-r border-gold-500 opacity-0 group-hover:opacity-100 transition-opacity duration-500 delay-300"></div>
            </div>
          ))}
        </div>
        
        {/* Mobile Swipe Indicator */}
        <div className="flex justify-center gap-2 md:hidden">
            {galleryItems.map((_, i) => (
                <div key={i} className="w-1.5 h-1.5 rounded-full bg-white/20 first:bg-gold-500"></div>
            ))}
        </div>
      </div>
    </section>
  );
};