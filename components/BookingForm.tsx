import React, { useState } from 'react';
import { Button } from './Button';
import { BookingFormData } from '../types';

export const BookingForm: React.FC = () => {
  const [formData, setFormData] = useState<BookingFormData>({
    name: '',
    role: 'Player',
    team: '',
    contact: '',
    requirements: ''
  });
  
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Simulate API call
    setTimeout(() => {
      setSubmitted(true);
    }, 1000);
  };

  if (submitted) {
    return (
      <section id="booking" className="py-24 bg-black relative">
        <div className="max-w-3xl mx-auto px-6 text-center">
           <div className="w-20 h-20 bg-gold-500 rounded-full flex items-center justify-center mx-auto mb-8 animate-[bounce_1s]">
              <svg className="w-10 h-10 text-black" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path></svg>
           </div>
           <h2 className="font-serif text-3xl md:text-4xl text-white mb-4">Request Received</h2>
           <p className="text-gray-400">Our concierge team will contact you via WhatsApp or Email strictly within 1 hour to confirm details.</p>
        </div>
      </section>
    );
  }

  return (
    <section id="booking" className="py-16 md:py-24 bg-black relative border-t border-white/10">
      <div className="absolute inset-0 bg-noise opacity-20 pointer-events-none"></div>
      
      <div className="max-w-4xl mx-auto px-6 relative z-10">
        <div className="text-center mb-10 md:mb-16">
          <span className="text-gold-500 text-xs md:text-sm tracking-[0.3em] uppercase mb-3 block">Limited Availability</span>
          <h2 className="font-serif text-3xl md:text-5xl text-white mb-4 md:mb-6">Secure Your Session</h2>
          <p className="text-gray-400 text-sm md:text-base max-w-xl mx-auto">
            Due to high demand during the tournament, slots are strictly limited. Priority is given to full team bookings and federation referrals.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="bg-gray-900/50 backdrop-blur-sm p-6 md:p-12 rounded-2xl border border-white/10 shadow-2xl">
          <div className="grid md:grid-cols-2 gap-6 md:gap-8 mb-8">
            
            {/* Full Name */}
            <div className="space-y-2">
              <label className="text-xs uppercase tracking-wider text-gray-500">Full Name</label>
              <input 
                type="text" 
                name="name"
                required
                className="w-full bg-black border border-gray-800 rounded-lg p-4 text-white text-base focus:border-gold-500 focus:outline-none transition-colors placeholder-gray-700"
                placeholder="e.g. Kylian..."
                value={formData.name}
                onChange={handleChange}
              />
            </div>

            {/* Role */}
            <div className="space-y-2">
              <label className="text-xs uppercase tracking-wider text-gray-500">Role</label>
              <div className="relative">
                <select 
                  name="role"
                  className="w-full bg-black border border-gray-800 rounded-lg p-4 text-white text-base focus:border-gold-500 focus:outline-none transition-colors appearance-none"
                  value={formData.role}
                  onChange={handleChange}
                >
                  <option>Player</option>
                  <option>Coaching Staff</option>
                  <option>Agent / Representative</option>
                  <option>Federation Official</option>
                  <option>Family / Guest</option>
                </select>
                <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none text-gray-500">
                    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M6 9l6 6 6-6"/></svg>
                </div>
              </div>
            </div>

            {/* Team / Federation */}
            <div className="space-y-2">
              <label className="text-xs uppercase tracking-wider text-gray-500">Team / Federation</label>
              <input 
                type="text" 
                name="team"
                required
                className="w-full bg-black border border-gray-800 rounded-lg p-4 text-white text-base focus:border-gold-500 focus:outline-none transition-colors placeholder-gray-700"
                placeholder="e.g. France National Team"
                value={formData.team}
                onChange={handleChange}
              />
            </div>

            {/* Contact */}
            <div className="space-y-2">
              <label className="text-xs uppercase tracking-wider text-gray-500">Secure Contact (WhatsApp)</label>
              <input 
                type="tel" 
                name="contact"
                required
                className="w-full bg-black border border-gray-800 rounded-lg p-4 text-white text-base focus:border-gold-500 focus:outline-none transition-colors placeholder-gray-700"
                placeholder="+1 ..."
                value={formData.contact}
                onChange={handleChange}
              />
            </div>

            {/* Requirements / Location */}
            <div className="space-y-2 md:col-span-2">
              <label className="text-xs uppercase tracking-wider text-gray-500">Requirements / Location</label>
              <textarea 
                name="requirements"
                required
                rows={3}
                className="w-full bg-black border border-gray-800 rounded-lg p-4 text-white text-base focus:border-gold-500 focus:outline-none transition-colors placeholder-gray-700 resize-none"
                placeholder="Please specify hotel area or stadium requirements..."
                value={formData.requirements}
                onChange={handleChange}
              />
            </div>
          </div>
          
          <Button fullWidth type="submit" className="text-lg py-5 shadow-xl shadow-gold-500/10">
            Request Concierge Booking
          </Button>
          <p className="text-center text-gray-600 text-[10px] md:text-xs mt-6">
            By submitting, you agree to our privacy policy. All inquiries are handled with strict confidentiality.
          </p>
        </form>
      </div>
    </section>
  );
};