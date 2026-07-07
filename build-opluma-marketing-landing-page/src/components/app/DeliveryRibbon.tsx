import React, { useState } from 'react';
import { MapPin, ChevronDown, Check, X, ShieldCheck, Clock } from 'lucide-react';

export const DeliveryRibbon: React.FC = () => {
  const [location, setLocation] = useState('Madgaon 403601');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [customPin, setCustomPin] = useState('');

  const presetLocations = [
    { city: 'Madgaon, Goa', pin: '403601', status: 'Prime 2-Hour Delivery Eligible' },
    { city: 'Mumbai, MH', pin: '400001', status: 'Prime Same-Day Eligible' },
    { city: 'Bangalore, KA', pin: '560001', status: 'Prime Same-Day Eligible' },
    { city: 'New Delhi, DL', pin: '110001', status: 'Prime Next-Day Eligible' },
    { city: 'Panaji, Goa', pin: '403001', status: 'Prime 2-Hour Delivery Eligible' },
  ];

  const handleUpdateLocation = (newLoc: string) => {
    setLocation(newLoc);
    setIsModalOpen(false);
  };

  return (
    <>
      {/* Dark Grey Ribbon (#232F3E / dark gray) */}
      <div 
        onClick={() => setIsModalOpen(true)}
        className="bg-[#232F3E] text-white py-2 px-3 md:px-6 cursor-pointer hover:bg-[#2c3a4d] transition-colors flex items-center justify-between text-xs sm:text-sm font-semibold select-none border-b border-white/5"
      >
        <div className="max-w-7xl mx-auto w-full flex items-center justify-between">
          <div className="flex items-center gap-1.5 overflow-hidden text-ellipsis whitespace-nowrap">
            <MapPin size={16} className="text-[#FF9900] shrink-0 animate-pulse" />
            <span className="text-gray-300">Deliver to</span>
            <span className="text-white font-bold underline decoration-[#FF9900]/50 underline-offset-4">{location}</span>
            <span className="text-[#00E676] text-[11px] font-bold ml-1 hidden sm:inline-block">
              • Prime Active
            </span>
          </div>
          
          <div className="flex items-center gap-1 text-[#FF9900] font-bold text-xs shrink-0 pl-2">
            <span>Update Location</span>
            <ChevronDown size={14} />
          </div>
        </div>
      </div>

      {/* Location Selector Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div 
            className="fixed inset-0 bg-black/70 backdrop-blur-sm animate-fade-in"
            onClick={() => setIsModalOpen(false)}
          />

          <div className="relative w-full max-w-md bg-[#1a2332] border border-white/15 rounded-3xl p-6 shadow-2xl z-10 animate-scale-up text-white">
            <div className="flex items-center justify-between pb-4 border-b border-white/10 mb-4">
              <div className="flex items-center gap-2">
                <MapPin className="text-[#FF9900]" size={20} />
                <h3 className="font-['Space_Grotesk'] font-bold text-lg">Choose your delivery address</h3>
              </div>
              <button 
                onClick={() => setIsModalOpen(false)}
                className="p-1.5 rounded-lg bg-white/5 hover:bg-white/10 text-gray-400 hover:text-white"
              >
                <X size={18} />
              </button>
            </div>

            <p className="text-xs text-gray-300 mb-4 leading-relaxed">
              Delivery options and Opluma Fast scores vary by postal location. Select a preset or enter your PIN code below:
            </p>

            {/* Custom PIN Input */}
            <form 
              onSubmit={(e) => {
                e.preventDefault();
                if (customPin.trim()) {
                  handleUpdateLocation(customPin.trim());
                }
              }}
              className="flex items-center gap-2 mb-6"
            >
              <input
                type="text"
                value={customPin}
                onChange={(e) => setCustomPin(e.target.value)}
                placeholder="Enter PIN / ZIP Code (e.g. 403601)"
                className="flex-1 px-4 py-2.5 rounded-xl bg-[#0F1111] border border-white/10 text-white text-sm outline-none focus:border-[#FF9900] placeholder:text-gray-500"
              />
              <button
                type="submit"
                className="px-4 py-2.5 rounded-xl bg-[#FF9900] text-black font-bold text-sm hover:bg-[#ffaa2b] active:scale-95 transition-all"
              >
                Apply
              </button>
            </form>

            {/* Preset List */}
            <div className="space-y-2">
              <span className="text-[11px] font-bold uppercase tracking-wider text-gray-400 block mb-1">
                Popular Prime Fulfillment Centers
              </span>
              {presetLocations.map((loc, i) => {
                const isSelected = location.includes(loc.pin);
                return (
                  <div
                    key={i}
                    onClick={() => handleUpdateLocation(`${loc.city} ${loc.pin}`)}
                    className={`p-3 rounded-xl border transition-all cursor-pointer flex items-center justify-between ${
                      isSelected 
                        ? 'bg-[#232F3E] border-[#FF9900] text-white' 
                        : 'bg-[#0F1111]/60 border-white/5 hover:border-white/20 text-gray-300'
                    }`}
                  >
                    <div>
                      <div className="font-bold text-sm flex items-center gap-2">
                        <span>{loc.city} ({loc.pin})</span>
                        {isSelected && <Check size={14} className="text-[#FF9900]" />}
                      </div>
                      <div className="text-[11px] text-[#00E676] flex items-center gap-1 mt-0.5">
                        <Clock size={12} /> {loc.status}
                      </div>
                    </div>
                    {isSelected && (
                      <span className="text-[10px] bg-[#FF9900] text-black px-2 py-0.5 rounded font-black uppercase">
                        Current
                      </span>
                    )}
                  </div>
                );
              })}
            </div>

            <div className="mt-6 pt-4 border-t border-white/10 flex items-center gap-2 text-xs text-[#00E676]">
              <ShieldCheck size={16} />
              <span>All addresses backed by Opluma Zero-Toxin Fulfillment guarantee.</span>
            </div>
          </div>
        </div>
      )}
    </>
  );
};
