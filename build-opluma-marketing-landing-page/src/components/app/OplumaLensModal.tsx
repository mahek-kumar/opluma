import React, { useState, useEffect, useRef } from 'react';
import { Product, MOCK_PRODUCTS } from '../../data/mockProducts';
import { X, Scan, Sparkles, RefreshCw, Volume2, VolumeX, Barcode } from 'lucide-react';
import confetti from 'canvas-confetti';

interface OplumaLensModalProps {
  isOpen: boolean;
  onClose: () => void;
  onScanComplete: (scannedProduct: Product) => void;
}

export const OplumaLensModal: React.FC<OplumaLensModalProps> = ({
  isOpen,
  onClose,
  onScanComplete
}) => {
  const [isWebRTCSupported, setIsWebRTCSupported] = useState(false);
  const [useWebRTC, setUseWebRTC] = useState(false);
  const [isScanningActive, setIsScanningActive] = useState(false);
  const [scanProgress, setScanProgress] = useState(0);
  const [selectedTarget, setSelectedTarget] = useState<Product>(MOCK_PRODUCTS[0]);
  const [soundEnabled, setSoundEnabled] = useState(true);
  const videoRef = useRef<HTMLVideoElement>(null);

  // Pick 4 featured products as interactive targets on the simulated shelf
  const shelfTargets = [
    MOCK_PRODUCTS[0], // Bournvita (3.8 Alert Red)
    MOCK_PRODUCTS[1], // Whole Truth Cocoa (9.8 Grade A)
    MOCK_PRODUCTS[2], // Maggi Noodles (3.5 Alert Red)
    MOCK_PRODUCTS[4], // Amul Organic Ghee (9.7 Grade A)
  ];

  useEffect(() => {
    if (!isOpen) {
      setIsScanningActive(false);
      setScanProgress(0);
      return;
    }

    // Check camera permission
    if (navigator.mediaDevices && typeof navigator.mediaDevices.getUserMedia === 'function') {
      setIsWebRTCSupported(true);
    }
  }, [isOpen]);

  // Activate real camera if requested
  useEffect(() => {
    let stream: MediaStream | null = null;
    if (isOpen && useWebRTC && videoRef.current) {
      navigator.mediaDevices.getUserMedia({ video: { facingMode: 'environment' } })
        .then((s) => {
          stream = s;
          if (videoRef.current) {
            videoRef.current.srcObject = s;
            videoRef.current.play();
          }
        })
        .catch(() => {
          setUseWebRTC(false);
        });
    }

    return () => {
      if (stream) {
        stream.getTracks().forEach(track => track.stop());
      }
    };
  }, [isOpen, useWebRTC]);

  // --- Scan Simulation Logic ---
  const simulateProductScan = (targetProduct?: Product) => {
    if (isScanningActive) return;

    const target = targetProduct || selectedTarget || MOCK_PRODUCTS[Math.floor(Math.random() * MOCK_PRODUCTS.length)];
    setSelectedTarget(target);
    setIsScanningActive(true);
    setScanProgress(0);

    // Trigger haptic feedback if supported
    if ('vibrate' in navigator) {
      try {
        navigator.vibrate([100, 50, 100]);
      } catch {
        // Ignore if blocked by browser
      }
    }

    // Play chime audio or simulated feedback
    if (soundEnabled) {
      try {
        const audioCtx = new (window.AudioContext || (window as any).webkitAudioContext)();
        const osc = audioCtx.createOscillator();
        const gain = audioCtx.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(587.33, audioCtx.currentTime); // D5
        osc.frequency.exponentialRampToValueAtTime(880, audioCtx.currentTime + 0.3); // A5
        gain.gain.setValueAtTime(0.2, audioCtx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.01, audioCtx.currentTime + 0.4);
        osc.connect(gain);
        gain.connect(audioCtx.destination);
        osc.start();
        osc.stop(audioCtx.currentTime + 0.4);
      } catch {
        // Audio fallback
      }
    }

    // 1.5-second loading state progress loop
    const startTime = performance.now();
    const duration = 1500; // exactly 1.5s

    const updateProgress = (currentTime: number) => {
      const elapsed = currentTime - startTime;
      const prog = Math.min((elapsed / duration) * 100, 100);
      setScanProgress(prog);

      if (prog < 100) {
        requestAnimationFrame(updateProgress);
      } else {
        // Resolution after 1.5 seconds!
        if ('vibrate' in navigator) {
          try { navigator.vibrate([200]); } catch {}
        }
        
        // Trigger celebratory confetti if score is high (8.0+)
        if (target.oplumaData.overallScore >= 8.0) {
          confetti({
            particleCount: 80,
            spread: 70,
            origin: { y: 0.6 },
            colors: ['#00E676', '#FF9900', '#ffffff']
          });
        }

        setTimeout(() => {
          setIsScanningActive(false);
          setScanProgress(0);
          onScanComplete(target);
        }, 150);
      }
    };

    requestAnimationFrame(updateProgress);
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 bg-[#0F1111] text-white flex flex-col overflow-hidden animate-fade-in">
      
      {/* Top Header of Scanner */}
      <header className="relative z-30 p-4 bg-gradient-to-b from-black/90 to-transparent flex items-center justify-between">
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-lg bg-[#00E676] text-black flex items-center justify-center font-black animate-pulse">
            <Scan size={18} className="stroke-[2.5]" />
          </div>
          <div>
            <div className="flex items-center gap-1.5">
              <h3 className="font-['Space_Grotesk'] font-bold text-base text-white leading-none">
                Opluma AI Lens
              </h3>
              <span className="text-[10px] bg-[#FF9900] text-black font-black px-1.5 py-0.5 rounded uppercase">
                v4.2 Live
              </span>
            </div>
            <p className="text-[11px] text-gray-300">
              Optical Computer Vision & Lab Telemetry
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          {isWebRTCSupported && (
            <button
              onClick={() => setUseWebRTC(!useWebRTC)}
              className={`px-3 py-1.5 rounded-full text-xs font-bold transition-all border ${
                useWebRTC 
                  ? 'bg-[#00E676] text-black border-[#00E676]' 
                  : 'bg-[#232F3E] text-white border-white/20 hover:bg-white/10'
              }`}
            >
              {useWebRTC ? 'Live Camera: ON' : 'Try Live Cam'}
            </button>
          )}

          <button
            onClick={() => setSoundEnabled(!soundEnabled)}
            className="p-2 rounded-full bg-[#232F3E] hover:bg-white/10 text-gray-300 hover:text-white"
            title="Toggle Scan Sound"
          >
            {soundEnabled ? <Volume2 size={18} /> : <VolumeX size={18} />}
          </button>

          <button
            onClick={onClose}
            className="p-2 rounded-full bg-[#232F3E] hover:bg-[#F44336] hover:text-white text-gray-300 transition-colors"
            title="Close Scanner"
          >
            <X size={20} />
          </button>
        </div>
      </header>

      {/* Main Camera Feed / Simulated Shelf Area */}
      <div 
        className="flex-1 relative flex items-center justify-center overflow-hidden bg-black cursor-crosshair select-none"
        onClick={() => simulateProductScan()}
      >
        {/* Live WebRTC Camera Stream or Simulated E-Commerce Store Background */}
        {useWebRTC ? (
          <video
            ref={videoRef}
            playsInline
            muted
            className="absolute inset-0 w-full h-full object-cover"
          />
        ) : (
          <div className="absolute inset-0 z-0">
            {/* Blurred Store Background Simulation */}
            <img 
              src="https://images.unsplash.com/photo-1578916171728-46686eac8d58?auto=format&fit=crop&w=1200&q=80" 
              alt="Store Shelf Simulation" 
              className="w-full h-full object-cover filter blur-[2px] brightness-[0.45] scale-105 animate-pulse-glow"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#0F1111] via-transparent to-[#0F1111]/80"></div>
          </div>
        )}

        {/* --- VIEWFINDER GRID OVERLAY --- */}
        <div className="relative z-10 w-[82vw] max-w-sm aspect-[3/4] border-2 border-dashed border-white/30 rounded-3xl flex flex-col justify-between p-4 sm:p-6 shadow-[0_0_50px_rgba(0,0,0,0.8)] overflow-hidden">
          
          {/* Corner Brackets */}
          <div className="absolute top-0 left-0 w-8 h-8 border-t-4 border-l-4 border-[#00E676] rounded-tl-xl shadow-[0_0_10px_#00E676]"></div>
          <div className="absolute top-0 right-0 w-8 h-8 border-t-4 border-r-4 border-[#00E676] rounded-tr-xl shadow-[0_0_10px_#00E676]"></div>
          <div className="absolute bottom-0 left-0 w-8 h-8 border-b-4 border-l-4 border-[#00E676] rounded-bl-xl shadow-[0_0_10px_#00E676]"></div>
          <div className="absolute bottom-0 right-0 w-8 h-8 border-b-4 border-r-4 border-[#00E676] rounded-br-xl shadow-[0_0_10px_#00E676]"></div>

          {/* Sweeping Laser Line */}
          <div className="animate-laser-sweep"></div>

          {/* Top Info Inside Viewfinder */}
          <div className="text-center z-20 bg-black/60 backdrop-blur-md px-3 py-1.5 rounded-full border border-white/10 mx-auto">
            <span className="text-[11px] font-mono text-[#00E676] font-bold tracking-wider uppercase flex items-center gap-1.5">
              <Barcode size={14} /> AI Object & Barcode Recognition
            </span>
          </div>

          {/* Center Pulsing Prompt / Target Preview */}
          <div className="text-center my-auto z-20 space-y-3">
            {isScanningActive ? (
              <div className="bg-[#1a2332]/95 backdrop-blur-xl border-2 border-[#00E676] p-5 rounded-2xl shadow-2xl animate-scale-up space-y-3">
                <div className="flex items-center justify-between text-xs font-bold text-gray-300 font-mono">
                  <span className="flex items-center gap-1.5 text-[#00E676]">
                    <RefreshCw size={14} className="animate-spin" /> Analyzing Toxicology...
                  </span>
                  <span>{Math.round(scanProgress)}%</span>
                </div>

                {/* Progress bar */}
                <div className="w-full h-3 rounded-full bg-black/80 border border-white/10 overflow-hidden">
                  <div 
                    className="h-full bg-gradient-to-r from-[#00E676] via-[#FF9900] to-[#00E676] rounded-full transition-all duration-75"
                    style={{ width: `${scanProgress}%` }}
                  />
                </div>

                <div className="flex items-center gap-2 pt-1 text-left">
                  <img src={selectedTarget.image} alt="Thumbnail" className="w-10 h-10 rounded-lg object-contain bg-white p-1" />
                  <div className="truncate flex-1">
                    <span className="text-[10px] text-[#FF9900] font-bold block truncate">{selectedTarget.brand}</span>
                    <span className="text-xs font-bold text-white block truncate">{selectedTarget.title}</span>
                  </div>
                </div>
              </div>
            ) : (
              <div className="space-y-2 pointer-events-none">
                <div className="w-16 h-16 rounded-full bg-[#00E676]/20 border-2 border-[#00E676] flex items-center justify-center mx-auto text-[#00E676] animate-ping">
                  <Scan size={28} />
                </div>
                <p className="text-sm font-extrabold text-white tracking-wide font-['Space_Grotesk'] bg-black/70 px-4 py-2 rounded-xl backdrop-blur-md inline-block border border-white/10 shadow-lg">
                  Point at a product or tap screen...
                </p>
              </div>
            )}
          </div>

          {/* Bottom Info Inside Viewfinder */}
          <div className="text-center z-20">
            <span className="text-[10px] text-[#00E676] bg-black/80 px-2.5 py-1 rounded font-mono border border-[#00E676]/30">
              FSSAI & Scientific Toxicology Engine Active
            </span>
          </div>

        </div>
        {/* --- END VIEWFINDER --- */}

      </div>

      {/* Bottom Interactive Target Shelf (Let users click preset items to simulate scan!) */}
      <footer className="relative z-30 p-4 bg-[#1a2332] border-t border-white/10 shadow-2xl">
        <div className="max-w-4xl mx-auto space-y-3">
          <div className="flex items-center justify-between text-xs">
            <span className="font-bold text-gray-300 font-['Space_Grotesk'] flex items-center gap-1.5">
              <Sparkles size={14} className="text-[#FF9900]" />
              <span>Simulated Shelf Targets (Click any item to scan!):</span>
            </span>
            <span className="text-gray-400 text-[11px] hidden sm:inline">
              1.5s Optical Recognition Speed
            </span>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
            {shelfTargets.map((prod) => {
              const isSelected = selectedTarget.id === prod.id;
              return (
                <button
                  key={prod.id}
                  onClick={(e) => {
                    e.stopPropagation();
                    simulateProductScan(prod);
                  }}
                  disabled={isScanningActive}
                  className={`p-2 rounded-xl bg-[#232F3E] hover:bg-[#2c3a4d] border transition-all text-left flex items-center gap-2.5 group active:scale-95 ${
                    isSelected && isScanningActive 
                      ? 'border-[#00E676] shadow-[0_0_15px_rgba(0,230,118,0.4)]' 
                      : 'border-white/10 hover:border-[#FF9900]'
                  }`}
                >
                  <div className="w-10 h-10 rounded-lg bg-white p-1 shrink-0 overflow-hidden relative">
                    <img src={prod.image} alt={prod.title} className="w-full h-full object-contain" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="text-[10px] text-gray-400 truncate uppercase font-bold">{prod.brand}</div>
                    <div className="text-xs font-bold text-white truncate font-['Space_Grotesk']">{prod.title}</div>
                    <div className="flex items-center gap-1 mt-0.5">
                      <span className={`text-[10px] font-black px-1 rounded ${
                        prod.oplumaData.overallScore >= 8.0 ? 'bg-[#00E676] text-black' : 'bg-[#F44336] text-white'
                      }`}>
                        {prod.oplumaData.overallScore}/10
                      </span>
                    </div>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </footer>

    </div>
  );
};
