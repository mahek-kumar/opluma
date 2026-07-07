import React from 'react';
import { Hero3DDevice } from './Hero3DDevice';
import { MetricCounter } from './MetricCounter';
import { FeatureWalkthrough } from './FeatureWalkthrough';
import { ShieldCheck, ArrowRight, Sparkles, Scan, ChevronDown } from 'lucide-react';

interface LandingPageProps {
  onLaunchApp: () => void;
}

export const LandingPage: React.FC<LandingPageProps> = ({ onLaunchApp }) => {
  return (
    <div className="min-h-screen bg-[#0F1111] text-white relative overflow-x-hidden selection:bg-[#FF9900]/30">
      {/* Background Subtle Noise & Grid */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#232F3E15_1px,transparent_1px),linear-gradient(to_bottom,#232F3E15_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)] pointer-events-none"></div>

      {/* Persistent Sticky Top Navigation */}
      <header className="fixed top-0 left-0 right-0 z-50 bg-[#0F1111]/80 backdrop-blur-xl border-b border-white/10 px-4 md:px-8 py-3.5 transition-all">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-2 cursor-pointer" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-[#FF9900] to-[#00E676] p-0.5 flex items-center justify-center shadow-lg shadow-[#FF9900]/20">
              <div className="w-full h-full bg-[#0F1111] rounded-[10px] flex items-center justify-center">
                <Scan className="w-5 h-5 text-[#00E676]" />
              </div>
            </div>
            <div>
              <span className="font-['Space_Grotesk'] font-extrabold text-xl tracking-tight text-white">
                OPLUMA
              </span>
              <span className="text-[10px] bg-[#FF9900] text-black font-black px-1.5 py-0.5 rounded ml-1.5 align-middle">
                INDIA AI
              </span>
            </div>
          </div>

          <nav className="hidden md:flex items-center gap-8 text-sm font-semibold text-gray-300">
            <a href="#hero" className="hover:text-[#FF9900] transition-colors">3D AI Scanner</a>
            <a href="#metrics" className="hover:text-[#00E676] transition-colors">India Traction</a>
            <a href="#features" className="hover:text-[#FF9900] transition-colors">How It Works</a>
            <a href="#faq" className="hover:text-white transition-colors">FSSAI & Clean Grades</a>
          </nav>

          {/* Persistent Glowing "Launch App" Button fixed to Top Right */}
          <button
            onClick={onLaunchApp}
            className="group relative inline-flex items-center gap-2 px-5 py-2.5 rounded-xl font-bold font-['Space_Grotesk'] text-sm bg-[#FF9900] text-black shadow-[0_0_20px_rgba(255,153,0,0.5)] hover:shadow-[0_0_30px_rgba(255,153,0,0.8)] hover:bg-[#ffaa2b] active:scale-95 transition-all duration-200 overflow-hidden"
          >
            <div className="absolute inset-0 bg-white/20 translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-700 pointer-events-none"></div>
            <Sparkles size={16} className="text-black fill-black" />
            <span>Launch Review Platform</span>
            <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
          </button>
        </div>
      </header>

      {/* 1. Hero Section (100vh with 3D scroll-linked animation) */}
      <section id="hero" className="min-h-screen pt-24 pb-16 px-4 md:px-8 max-w-7xl mx-auto flex flex-col justify-center relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center min-h-[calc(100vh-8rem)]">
          
          {/* Hero Left Content */}
          <div className="lg:col-span-6 space-y-6 text-center lg:text-left pt-8 lg:pt-0">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#232F3E] border border-[#00E676]/40 text-[#00E676] text-xs font-bold uppercase tracking-wider animate-bounce">
              <ShieldCheck size={14} />
              <span>India's FSSAI & NOVA Scientific Review Platform</span>
            </div>

            <h1 className="text-4xl sm:text-6xl lg:text-7xl font-black font-['Space_Grotesk'] tracking-tight leading-[1.08] text-white">
              Scan <span className="text-[#FF9900]">Amazon India</span> & <span className="text-[#00E676]">Blinkit</span> For Truth.
            </h1>

            <p className="text-lg sm:text-xl text-gray-300 leading-relaxed max-w-xl mx-auto lg:mx-0 font-normal">
              Don't get fooled by greenwashing. Opluma AI decodes Indian ingredient labels, flags hidden sugars and synthetic dyes, and recommends 100% clean regional swaps in 1.5 seconds.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 pt-4">
              <button
                onClick={onLaunchApp}
                className="w-full sm:w-auto px-8 py-4 rounded-2xl bg-[#FF9900] hover:bg-[#ffaa2b] text-black font-['Space_Grotesk'] font-black text-lg shadow-[0_0_25px_rgba(255,153,0,0.6)] hover:shadow-[0_0_40px_rgba(255,153,0,0.9)] transition-all flex items-center justify-center gap-3 active:scale-95"
              >
                <Scan size={22} className="stroke-[2.5]" />
                <span>Launch Review Platform</span>
                <ArrowRight size={20} />
              </button>

              <a
                href="#features"
                className="w-full sm:w-auto px-6 py-4 rounded-2xl bg-[#232F3E] hover:bg-[#2e3d50] text-white font-bold text-base border border-white/10 transition-colors flex items-center justify-center gap-2"
              >
                <span>See How It Works</span>
              </a>
            </div>

            <div className="pt-6 flex items-center justify-center lg:justify-start gap-6 text-xs text-gray-400 border-t border-white/10">
              <div className="flex items-center gap-1.5">
                <div className="w-2 h-2 rounded-full bg-[#00E676]"></div>
                <span>Rupee ₹ Pricing</span>
              </div>
              <div className="flex items-center gap-1.5">
                <div className="w-2 h-2 rounded-full bg-[#FF9900]"></div>
                <span>Blinkit & Zepto Ready</span>
              </div>
              <div className="flex items-center gap-1.5">
                <div className="w-2 h-2 rounded-full bg-[#00E676]"></div>
                <span>FSSAI Compliant</span>
              </div>
            </div>
          </div>

          {/* Hero Right: 3D Scroll-Linked Interactive Canvas */}
          <div className="lg:col-span-6 h-[450px] sm:h-[550px] lg:h-[650px] relative w-full flex items-center justify-center">
            <Hero3DDevice />
            
            <div className="absolute bottom-4 left-1/2 -translate-x-1/2 lg:hidden text-center text-xs text-gray-500 animate-pulse flex items-center gap-1">
              <ChevronDown size={14} /> Scroll down to see 3D transformation
            </div>
          </div>

        </div>
      </section>

      {/* 2. Data & Traction Section (Animated metric counters with IntersectionObserver) */}
      <section id="metrics" className="py-16 px-4 md:px-8 max-w-7xl mx-auto relative z-10">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <span className="text-xs font-bold uppercase tracking-widest text-[#00E676] block mb-2 font-['Space_Grotesk']">
            Live Indian Consumer Telemetry
          </span>
          <h2 className="text-2xl sm:text-4xl font-extrabold font-['Space_Grotesk'] text-white">
            Trusted by Conscious Shoppers Across India
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <MetricCounter
            endValue={2450000}
            suffix="+"
            label="Active Indian Users & Scans"
            sublabel="Shoppers scanning pantry shelves across Mumbai, Delhi & Bangalore"
            duration={2200}
          />
          <MetricCounter
            endValue={94000000}
            suffix="+"
            label="Indian Barcodes & URLs Evaluated"
            sublabel="Products from Amazon.in, Blinkit, Zepto, and BigBasket analyzed"
            duration={2500}
          />
          <MetricCounter
            endValue={480}
            prefix="+"
            suffix="%"
            label="Clean Swaps Adopted"
            sublabel="Consumers switching from ultra-processed snacks to Grade A organic Indian brands"
            duration={2000}
          />
        </div>
      </section>

      {/* 3. Feature Walkthrough (Sticky Scroll Scanner Mockup + Feature description) */}
      <div id="features">
        <FeatureWalkthrough />
      </div>

      {/* Final Conversion Banner */}
      <section className="py-20 px-4 md:px-8 max-w-5xl mx-auto relative z-10 text-center">
        <div className="bg-gradient-to-b from-[#232F3E] to-[#1a2332] border-2 border-[#FF9900]/40 rounded-3xl p-8 sm:p-14 shadow-[0_0_50px_rgba(255,153,0,0.15)] relative overflow-hidden">
          <div className="absolute top-0 right-0 w-80 h-80 bg-[#00E676]/10 rounded-full blur-3xl -z-10"></div>
          
          <span className="px-3 py-1 rounded-full bg-[#0F1111] text-[#00E676] text-xs font-bold uppercase tracking-wider border border-[#00E676]/30 inline-block mb-6">
            Ready to Discover Clean Indian Products?
          </span>

          <h2 className="text-3xl sm:text-5xl font-black font-['Space_Grotesk'] text-white mb-6 leading-tight">
            Step Into the <span className="text-[#FF9900]">Opluma India</span> Review Interface Now.
          </h2>

          <p className="text-gray-300 max-w-2xl mx-auto text-base sm:text-lg mb-8">
            Test the live interactive review platform, paste links from Amazon India or Blinkit, scan pantry staples with optical computer vision, and see our Grade A to E safety ratings in action.
          </p>

          <button
            onClick={onLaunchApp}
            className="px-10 py-5 rounded-2xl bg-[#FF9900] hover:bg-[#ffaa2b] text-black font-['Space_Grotesk'] font-black text-xl shadow-[0_0_30px_rgba(255,153,0,0.7)] hover:shadow-[0_0_50px_rgba(255,153,0,1)] transition-all inline-flex items-center gap-3 active:scale-95"
          >
            <Scan size={26} className="stroke-[2.5]" />
            <span>Launch Review Platform</span>
            <ArrowRight size={24} />
          </button>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-white/10 py-12 px-4 md:px-8 bg-[#0F1111] text-gray-500 text-sm relative z-10">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-2">
            <Scan className="text-[#00E676] w-5 h-5" />
            <span className="font-['Space_Grotesk'] font-bold text-white text-base">OPLUMA INDIA</span>
            <span>© 2026 Opluma Technologies India Pvt Ltd. FSSAI Scientific Review Platform.</span>
          </div>
          <div className="flex items-center gap-6">
            <button onClick={onLaunchApp} className="hover:text-[#FF9900] transition-colors">Launch Platform</button>
            <a href="#hero" className="hover:text-[#00E676] transition-colors">Back to Top</a>
          </div>
        </div>
      </footer>
    </div>
  );
};
