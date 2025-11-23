import React, { useState } from 'react';
import { Plus, Minus } from 'lucide-react';

const faqs = [
  {
    question: "Do you sign NDAs?",
    answer: "Absolutely. Every member of our staff signs a strict Non-Disclosure Agreement before joining. We have a zero-tolerance policy for photos, autographs, or social media usage."
  },
  {
    question: "How do you handle hotel security?",
    answer: "We are experienced in navigating high-security team environments. We coordinate with team liaison officers beforehand to ensure our barbers are cleared for entry upon arrival."
  },
  {
    question: "What equipment do you bring?",
    answer: "We bring a fully self-sufficient mobile suite: wireless professional clippers, lighting, portable mirrors, and sanitation equipment. We only need a chair and a power outlet."
  },
  {
    question: "Can you cut entire teams?",
    answer: "Yes. For full team bookings, we deploy multiple senior barbers to ensure the entire squad is serviced within a 3-4 hour window."
  }
];

export const FAQ: React.FC = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section className="py-20 bg-black border-t border-white/5">
      <div className="max-w-4xl mx-auto px-6">
        <h2 className="font-serif text-3xl md:text-4xl text-white mb-12 text-center">Concierge Queries</h2>
        
        <div className="space-y-4">
          {faqs.map((faq, idx) => (
            <div key={idx} className="border-b border-white/10 last:border-0">
              <button 
                className="w-full py-6 flex justify-between items-center text-left group focus:outline-none"
                onClick={() => setOpenIndex(openIndex === idx ? null : idx)}
              >
                <span className={`text-lg md:text-xl font-light transition-colors duration-300 ${openIndex === idx ? 'text-white' : 'text-gray-400 group-hover:text-white'}`}>
                  {faq.question}
                </span>
                <span className={`transition-transform duration-300 ${openIndex === idx ? 'rotate-180 text-gold-500' : 'text-gray-600'}`}>
                  {openIndex === idx ? <Minus size={20} /> : <Plus size={20} />}
                </span>
              </button>
              
              <div className={`overflow-hidden transition-all duration-500 ease-in-out ${openIndex === idx ? 'max-h-48 opacity-100 mb-6' : 'max-h-0 opacity-0'}`}>
                <p className="text-gray-500 leading-relaxed pr-8">
                  {faq.answer}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};