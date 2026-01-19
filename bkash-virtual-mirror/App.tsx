
import React, { useState, useCallback, useEffect, useRef } from 'react';
import CameraView from './components/CameraView';
import OutfitSelector from './components/OutfitSelector';
import { Outfit, TryOnResult } from './types';
import { OUTFITS } from './constants';
import { geminiService } from './services/geminiService';

const App: React.FC = () => {
  const [selectedOutfit, setSelectedOutfit] = useState<Outfit>(OUTFITS[0]);
  const [isProcessing, setIsProcessing] = useState(false);
  const [results, setResults] = useState<TryOnResult[]>([]);
  const [activeResultIndex, setActiveResultIndex] = useState<number | null>(null);
  const [showToast, setShowToast] = useState(false);
  const [gallery, setGallery] = useState<TryOnResult[]>(() => {
    try {
      const saved = localStorage.getItem('bkash_mirror_v9');
      return saved ? JSON.parse(saved) : [];
    } catch (e) {
      return [];
    }
  });

  const sidebarRef = useRef<HTMLElement>(null);

  useEffect(() => {
    localStorage.setItem('bkash_mirror_v9', JSON.stringify(gallery));
  }, [gallery]);

  const handleCapture = useCallback(async (base64Image: string) => {
    setIsProcessing(true);
    try {
      const resultUrl = await geminiService.tryOnOutfit(base64Image, selectedOutfit.prompt);
      if (resultUrl) {
        const newResult: TryOnResult = {
          imageUrl: resultUrl,
          outfitId: selectedOutfit.id,
          outfitName: selectedOutfit.name,
          outfitCategory: (selectedOutfit as any).category,
          timestamp: Date.now(),
        };
        setResults(prev => [newResult, ...prev]);
        setActiveResultIndex(0);
      } else {
        alert("Generation failed. Please ensure you are in a well-lit area.");
      }
    } catch (error) {
      console.error(error);
      alert("Style generation failed. Please try again.");
    } finally {
      setIsProcessing(false);
    }
  }, [selectedOutfit]);

  const saveToGallery = () => {
    if (activeResultIndex !== null) {
      const item = results[activeResultIndex];
      if (!gallery.find(g => g.timestamp === item.timestamp)) {
        setGallery(prev => [item, ...prev]);
        setShowToast(true);
        setTimeout(() => setShowToast(false), 3000);
        return true;
      }
    }
    return false;
  };

  const downloadToDevice = () => {
    if (activeResultIndex !== null) {
      const item = results[activeResultIndex];
      const link = document.createElement('a');
      link.href = item.imageUrl;
      link.download = `bkash-style-${item.timestamp}.png`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
    }
  };

  return (
    <div className="h-screen w-full bg-[#F3F4F6] flex flex-col overflow-x-hidden overflow-y-auto lg:overflow-hidden paper-texture">
      {/* bKash Header */}
      <header className="h-20 flex-shrink-0 bg-white border-b border-gray-100 px-6 lg:px-12 flex items-center justify-between z-50 sticky top-0 shadow-sm">
        <div className="flex items-center space-x-4">
          <div className="w-10 h-10 lg:w-12 lg:h-12 bg-bkash rounded-2xl flex items-center justify-center shadow-lg shadow-bkash/30">
            <i className="fas fa-magic text-white text-lg lg:text-xl"></i>
          </div>
          <div>
            <h1 className="text-lg lg:text-xl font-black tracking-tight text-slate-800 leading-tight">
              <span className="text-bkash">bKash</span> virtual mirror
            </h1>
            <p className="text-[11px] lg:text-[13px] font-bold text-gray-400 uppercase tracking-widest leading-none bengali-font mt-1">
              ডিজিটাল স্টাইল সহকারী
            </p>
          </div>
        </div>
        
        <div className="hidden sm:flex items-center space-x-6">
          <div className="flex flex-col items-end">
            <span className="text-[10px] font-black text-gray-300 uppercase tracking-widest">Mirror v9</span>
            <span className="text-[11px] font-bold text-green-500 uppercase flex items-center">
              <span className="w-2 h-2 bg-green-500 rounded-full mr-2 animate-pulse"></span>
              Secure Connection
            </span>
          </div>
        </div>
      </header>

      {/* Main Container */}
      <div className="flex-grow flex flex-col lg:flex-row relative">
        
        {/* Mirror Hub - Camera section */}
        <main className="w-full lg:flex-grow order-1 lg:order-2 p-4 lg:p-10 flex flex-col h-[520px] lg:h-full relative flex-shrink-0">
          <div className="relative flex-grow rounded-[32px] lg:rounded-[40px] overflow-hidden bg-slate-900 shadow-2xl border-4 border-white transition-all duration-700">
            <CameraView 
              onCapture={handleCapture} 
              isProcessing={isProcessing} 
              liveMode={false}
              arOverlay={activeResultIndex !== null ? results[activeResultIndex].imageUrl : null}
            />
            
            {/* Contextual Action Overlay */}
            <div className="absolute bottom-6 lg:bottom-10 left-0 right-0 flex justify-center items-center space-x-4 z-40 px-4">
              {activeResultIndex !== null && !isProcessing && (
                <div className="flex items-center space-x-2 bg-white/95 backdrop-blur-xl p-2 rounded-full shadow-2xl border border-white animate-in slide-in-from-bottom-5 duration-500">
                  <button 
                    onClick={() => setActiveResultIndex(null)}
                    className="w-10 h-10 lg:w-12 lg:h-12 rounded-full bg-slate-100 text-slate-900 flex items-center justify-center hover:bg-slate-200 transition-all active:scale-90"
                    title="Clear Result"
                  >
                    <i className="fas fa-times text-xs lg:text-sm"></i>
                  </button>
                  <button 
                    onClick={saveToGallery}
                    className="h-10 lg:h-12 px-5 lg:px-8 rounded-full bg-bkash text-white text-[9px] lg:text-[11px] font-black uppercase tracking-widest hover:scale-105 active:scale-95 transition-all shadow-lg flex items-center"
                  >
                    <i className="fas fa-heart mr-2"></i>
                    Save
                  </button>
                  <button 
                    onClick={downloadToDevice}
                    className="h-10 lg:h-12 px-5 lg:px-8 rounded-full bg-slate-800 text-white text-[9px] lg:text-[11px] font-black uppercase tracking-widest hover:scale-105 active:scale-95 transition-all shadow-lg flex items-center"
                  >
                    <i className="fas fa-download mr-2"></i>
                    Download
                  </button>
                </div>
              )}
            </div>

            {/* Processing Indicator */}
            {isProcessing && (
              <div className="absolute inset-0 bg-black/60 backdrop-blur-sm z-50 flex flex-col items-center justify-center">
                <div className="w-20 h-20 lg:w-24 lg:h-24 relative mb-6">
                   <div className="absolute inset-0 border-4 border-bkash/20 rounded-full"></div>
                   <div className="absolute inset-0 border-4 border-bkash border-t-transparent rounded-full animate-spin"></div>
                   <div className="absolute inset-0 flex items-center justify-center">
                     <i className="fas fa-magic text-bkash text-xl lg:text-2xl animate-pulse"></i>
                   </div>
                </div>
                <p className="text-white text-[10px] lg:text-xs font-black uppercase tracking-[0.3em] animate-pulse">Designing your look...</p>
                <p className="text-white/40 text-[9px] mt-2 font-medium bengali-font">অনুগ্রহ করে অপেক্ষা করুন</p>
              </div>
            )}
          </div>
        </main>

        {/* Scrollable Sidebar (Below camera on mobile) */}
        <aside 
          ref={sidebarRef}
          className="w-full lg:w-[420px] flex-shrink-0 bg-transparent lg:h-full lg:overflow-y-auto scroll-smooth custom-scrollbar p-6 lg:p-10 order-2 lg:order-1 relative z-10"
        >
          <div className="bkash-card p-6 lg:p-8 mb-6 lg:mb-8 transition-all hover:shadow-xl">
            <OutfitSelector 
              selectedId={selectedOutfit.id} 
              onSelect={(o) => { 
                setSelectedOutfit(o); 
                setActiveResultIndex(null); 
                // Auto scroll to camera on mobile selection
                if (window.innerWidth < 1024) {
                   window.scrollTo({ top: 0, behavior: 'smooth' });
                }
              }} 
            />
          </div>

          <div className="bkash-card p-6 lg:p-8 mb-8 lg:mb-10 transition-all hover:shadow-xl overflow-hidden">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-[10px] font-black uppercase text-gray-400 tracking-widest">My Collection</h3>
              <span className="text-[10px] lg:text-[11px] font-bold text-bkash bg-bkash/5 px-3 py-1 rounded-full border border-bkash/10">{gallery.length} SAVED</span>
            </div>
            
            {gallery.length > 0 ? (
              <div className="grid grid-cols-2 gap-3 lg:gap-4">
                {gallery.map(item => (
                  <button 
                    key={item.timestamp} 
                    onClick={() => { 
                      setResults(prev => [item, ...prev.filter(r => r.timestamp !== item.timestamp)]); 
                      setActiveResultIndex(0); 
                      if (window.innerWidth < 1024) {
                        window.scrollTo({ top: 0, behavior: 'smooth' });
                      }
                    }} 
                    className="group relative aspect-[3/4] rounded-2xl overflow-hidden border-2 border-transparent hover:border-bkash transition-all shadow-sm active:scale-95 bg-slate-100"
                  >
                    <img src={item.imageUrl} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" alt="Style gallery" />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex flex-col justify-end p-3">
                      <p className="text-white text-[9px] font-black uppercase truncate">{item.outfitName}</p>
                      <p className="text-bkash text-[7px] font-bold uppercase">{item.outfitCategory}</p>
                    </div>
                  </button>
                ))}
              </div>
            ) : (
              <div className="py-12 border-2 border-dashed border-gray-200 rounded-[2rem] flex flex-col items-center justify-center opacity-30">
                <i className="fas fa-images text-2xl mb-3 text-gray-400"></i>
                <p className="text-[10px] font-bold uppercase tracking-widest text-center px-4 leading-relaxed bengali-font">আপনার স্টাইল এখানে দেখা যাবে</p>
              </div>
            )}
          </div>

          <div className="flex items-center p-5 bg-white rounded-[2rem] border border-gray-100 shadow-sm mb-12">
            <div className="w-10 h-10 bg-blue-50 rounded-full flex items-center justify-center mr-4">
              <i className="fas fa-shield-alt text-blue-500"></i>
            </div>
            <div className="flex flex-col">
              <span className="text-[11px] font-black text-gray-900 leading-none uppercase tracking-wider">bKash Verified AI</span>
              <p className="text-[9px] text-gray-400 font-medium bengali-font">নিরাপদ এবং গোপনীয় ভার্চুয়াল ফিটিং</p>
            </div>
          </div>
        </aside>

        {/* Toast Notification */}
        <div className={`fixed bottom-8 left-1/2 -translate-x-1/2 z-[60] transition-all duration-500 flex items-center space-x-3 bg-slate-900 text-white px-6 py-3 rounded-2xl shadow-2xl ${showToast ? 'opacity-100 translate-y-0 scale-100' : 'opacity-0 translate-y-10 scale-95 pointer-events-none'}`}>
           <i className="fas fa-check-circle text-green-400"></i>
           <span className="text-xs font-bold uppercase tracking-widest bengali-font">সংরক্ষণ করা হয়েছে</span>
        </div>
      </div>
    </div>
  );
};

export default App;
