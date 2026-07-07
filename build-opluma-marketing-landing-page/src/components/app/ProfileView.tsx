import React from 'react';
import { User, ShieldCheck, Heart, Award, Scan, Sparkles, Barcode } from 'lucide-react';
import { OplumaScoreBadge } from '../OplumaScoreBadge';
import { MOCK_PRODUCTS } from '../../data/mockProducts';

interface ProfileViewProps {
  onOpenLens: () => void;
  onSelectProduct: (product: any) => void;
}

export const ProfileView: React.FC<ProfileViewProps> = ({ onOpenLens, onSelectProduct }) => {
  const recentScans = [
    {
      id: 'scan-9821',
      date: 'Today, 2:15 PM',
      status: 'Scanned via Blinkit Barcode',
      product: MOCK_PRODUCTS[1], // Whole Truth Cocoa (9.8 Grade A)
    },
    {
      id: 'scan-8410',
      date: 'Yesterday',
      status: 'Amazon India URL Analysis',
      product: MOCK_PRODUCTS[0], // Bournvita (3.8 Alert Red)
    },
    {
      id: 'scan-7731',
      date: '3 days ago',
      status: 'Pantry Shelf Scan in Goa',
      product: MOCK_PRODUCTS[4], // Amul Organic Ghee (9.7 Grade A)
    },
    {
      id: 'scan-6621',
      date: 'Last week',
      status: 'Zepto Instant Delivery Scan',
      product: MOCK_PRODUCTS[2], // Maggi Noodles (3.5 Alert Red)
    }
  ];

  return (
    <div className="p-3 md:p-6 max-w-5xl mx-auto space-y-6 pb-28 sm:pb-16">
      
      {/* Profile Header Card */}
      <div className="bg-[#232F3E] rounded-3xl p-6 md:p-8 border border-white/10 shadow-2xl relative overflow-hidden flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
        <div className="absolute top-0 right-0 w-80 h-80 bg-[#00E676]/10 rounded-full blur-3xl -z-10"></div>
        
        <div className="flex items-center gap-5">
          <div className="w-16 h-16 md:w-20 md:h-20 rounded-2xl bg-gradient-to-br from-[#FF9900] to-[#00E676] p-0.5 shadow-xl shrink-0 flex items-center justify-center">
            <div className="w-full h-full bg-[#0F1111] rounded-[14px] flex items-center justify-center text-white text-2xl font-black">
              <User size={36} className="text-[#FF9900]" />
            </div>
          </div>

          <div className="space-y-1">
            <div className="flex items-center gap-2">
              <h2 className="text-2xl font-black font-['Space_Grotesk'] text-white">Indian Conscious Shopper</h2>
              <span className="bg-[#00E676]/20 text-[#00E676] px-2.5 py-0.5 rounded-full text-xs font-bold flex items-center gap-1 border border-[#00E676]/40">
                <ShieldCheck size={14} /> FSSAI Verified
              </span>
            </div>
            <p className="text-sm text-gray-400">
              Member since 2024 • India Region (Mumbai / Goa / Bangalore)
            </p>
          </div>
        </div>

        <div className="flex items-center gap-3 w-full md:w-auto">
          <button
            onClick={onOpenLens}
            className="flex-1 md:flex-none px-5 py-3 rounded-xl bg-[#FF9900] hover:bg-[#ffaa2b] text-black font-bold font-['Space_Grotesk'] text-sm flex items-center justify-center gap-2 shadow-lg transition-all active:scale-95"
          >
            <Scan size={18} className="stroke-[2.5]" />
            <span>Launch Barcode Scanner</span>
          </button>
        </div>
      </div>

      {/* Health & Quality Statistics Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="bg-[#232F3E] p-5 rounded-2xl border border-white/10 space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold uppercase tracking-wider text-gray-400">My Avg Pantry Grade</span>
            <Award size={20} className="text-[#00E676]" />
          </div>
          <div className="text-3xl font-black font-['Space_Grotesk'] text-white flex items-baseline gap-2">
            <span>Grade A</span>
            <span className="text-xs text-[#00E676] font-normal">Top 5% Cleanest in India</span>
          </div>
          <div className="w-full h-1.5 rounded-full bg-[#0F1111] overflow-hidden">
            <div className="w-[94%] h-full bg-[#00E676] rounded-full"></div>
          </div>
        </div>

        <div className="bg-[#232F3E] p-5 rounded-2xl border border-white/10 space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold uppercase tracking-wider text-gray-400">Toxins Avoided</span>
            <Heart size={20} className="text-[#F44336]" />
          </div>
          <div className="text-3xl font-black font-['Space_Grotesk'] text-white">
            <span>34 items</span>
          </div>
          <p className="text-xs text-gray-400">Ultra-processed snacks switched to Grade A organic Indian alternatives.</p>
        </div>

        <div className="bg-[#232F3E] p-5 rounded-2xl border border-white/10 space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold uppercase tracking-wider text-gray-400">Total Scans Logged</span>
            <Sparkles size={20} className="text-[#FF9900]" />
          </div>
          <div className="text-3xl font-black font-['Space_Grotesk'] text-white">
            <span>184 scans</span>
          </div>
          <p className="text-xs text-gray-400">In-store barcodes and Amazon/Blinkit link telemetries decoded.</p>
        </div>
      </div>

      {/* Scan History */}
      <div className="bg-[#232F3E] rounded-3xl p-6 md:p-8 border border-white/10 space-y-4">
        <div className="flex items-center justify-between pb-3 border-b border-white/10">
          <h3 className="text-lg font-bold font-['Space_Grotesk'] text-white flex items-center gap-2">
            <Barcode size={20} className="text-[#FF9900]" />
            <span>Recent Indian Product Scans & FSSAI Logs</span>
          </h3>
          <span className="text-xs text-[#00E676] font-semibold">Updated Live</span>
        </div>

        <div className="space-y-3">
          {recentScans.map((scan) => (
            <div
              key={scan.id}
              onClick={() => onSelectProduct(scan.product)}
              className="p-4 rounded-2xl bg-[#0F1111]/70 border border-white/5 hover:border-[#FF9900]/40 transition-all cursor-pointer flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 group"
            >
              <div className="flex items-center gap-4">
                <div className="w-16 h-16 rounded-xl bg-white p-1.5 shrink-0 overflow-hidden">
                  <img src={scan.product.image} alt={scan.product.title} className="w-full h-full object-contain" />
                </div>
                <div>
                  <div className="flex items-center gap-2 mb-0.5">
                    <span className="text-xs font-mono text-[#FF9900] font-bold">{scan.id}</span>
                    <span className="text-gray-400 text-xs">• {scan.date}</span>
                  </div>
                  <h4 className="text-sm font-bold text-white line-clamp-1 group-hover:text-[#FF9900] transition-colors font-['Space_Grotesk']">
                    {scan.product.title}
                  </h4>
                  <div className="text-xs text-gray-300 font-semibold flex items-center gap-1 mt-1">
                    <span>{scan.status}</span>
                    <span className="text-[#FF9900] font-mono">• ₹{scan.product.priceWhole}</span>
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-3 self-end sm:self-center">
                <OplumaScoreBadge score={scan.product.oplumaData.overallScore} grade={scan.product.oplumaData.grade} size="sm" showLabel />
              </div>
            </div>
          ))}
        </div>
      </div>

    </div>
  );
};
