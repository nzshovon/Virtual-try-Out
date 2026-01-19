
import React, { useState, useMemo } from 'react';
import { Outfit } from '../types';
import { OUTFITS } from '../constants';

interface OutfitSelectorProps {
  selectedId: string;
  onSelect: (outfit: Outfit) => void;
}

const CATEGORIES = ['All', 'Traditional', 'Street', 'Casual', 'Formal', 'Fantasy'];

const OutfitSelector: React.FC<OutfitSelectorProps> = ({ selectedId, onSelect }) => {
  const [activeCategory, setActiveCategory] = useState('All');

  const filteredOutfits = useMemo(() => {
    if (activeCategory === 'All') return OUTFITS;
    return OUTFITS.filter(o => o.category === activeCategory);
  }, [activeCategory]);

  const selectedOutfit = useMemo(() => 
    OUTFITS.find(o => o.id === selectedId) || OUTFITS[0], 
    [selectedId]
  );

  return (
    <div className="w-full space-y-8">
      <div className="space-y-4">
        <div className="flex items-center justify-between px-2">
          <h3 className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-500">Collection</h3>
          <span className="text-[10px] font-mono text-bkash bg-bkash/10 px-2 py-0.5 rounded-md border border-bkash/20">
            {filteredOutfits.length} ITEMS
          </span>
        </div>

        {/* Category Tabs */}
        <div className="flex overflow-x-auto pb-2 space-x-2 custom-scrollbar no-scrollbar">
          {CATEGORIES.map(cat => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`flex-shrink-0 px-4 py-1.5 rounded-full text-[10px] font-bold uppercase tracking-widest transition-all
                ${activeCategory === cat 
                  ? 'bg-bkash text-white shadow-lg shadow-bkash/20' 
                  : 'bg-slate-800 text-slate-400 hover:text-white hover:bg-slate-700'}`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Featured Selected Outfit Preview */}
      <div className="relative group animate-in fade-in slide-in-from-bottom-2 duration-500">
        <div className="absolute -inset-0.5 bg-gradient-to-r from-bkash to-pink-500 rounded-[32px] blur opacity-20 group-hover:opacity-30 transition duration-1000"></div>
        <div className="relative bg-slate-900/80 border border-white/10 rounded-[32px] overflow-hidden backdrop-blur-xl">
          <div className="flex flex-col md:flex-row">
            <div className="w-full md:w-40 h-56 md:h-auto overflow-hidden relative">
              <img 
                src={selectedOutfit.thumbnail} 
                className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110" 
                alt={selectedOutfit.name} 
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-transparent to-transparent"></div>
              <div className="absolute bottom-4 left-4">
                <span className="px-2 py-1 bg-bkash text-[8px] font-black uppercase tracking-[0.2em] rounded-md shadow-lg">Active</span>
              </div>
            </div>
            <div className="p-6 flex-grow flex flex-col justify-center">
              <span className="text-[9px] font-black text-bkash uppercase tracking-[0.3em] mb-1">
                {selectedOutfit.category}
              </span>
              <h4 className="text-xl font-black text-white mb-2 tracking-tight">
                {selectedOutfit.name}
              </h4>
              <p className="text-xs text-slate-400 leading-relaxed font-medium">
                {selectedOutfit.description}
              </p>
              <div className="mt-4 flex items-center space-x-2 text-slate-500">
                <i className="fas fa-check-circle text-[10px] text-bkash"></i>
                <span className="text-[9px] font-bold uppercase tracking-widest">Optimized for Mirror</span>
              </div>
            </div>
          </div>
        </div>
      </div>
      
      <div className="space-y-4">
        <div className="px-2">
          <h3 className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-500">Selection</h3>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-1 gap-3 overflow-y-auto custom-scrollbar pr-2 max-h-[400px]">
          {filteredOutfits.map((outfit) => (
            <button
              key={outfit.id}
              onClick={() => onSelect(outfit)}
              className={`group relative flex md:flex-row flex-col items-center md:items-start p-3 rounded-2xl transition-all duration-300 border-2 text-left
                ${selectedId === outfit.id 
                  ? 'bg-bkash/10 border-bkash shadow-[0_0_20px_rgba(226,19,110,0.1)]' 
                  : 'bg-slate-900/50 border-white/5 hover:border-white/10 hover:bg-slate-800'
                }`}
            >
              <div className="w-full md:w-16 h-28 md:h-16 rounded-xl overflow-hidden bg-slate-950 flex-shrink-0 relative">
                <img 
                  src={outfit.thumbnail} 
                  alt={outfit.name} 
                  className={`w-full h-full object-cover transition-transform duration-700 ${selectedId === outfit.id ? 'scale-110' : 'group-hover:scale-105'}`} 
                />
                <div className={`absolute inset-0 bg-bkash/20 transition-opacity duration-300 ${selectedId === outfit.id ? 'opacity-100' : 'opacity-0'}`}></div>
              </div>
              
              <div className="md:ml-4 mt-3 md:mt-0 overflow-hidden">
                <div className="flex items-center justify-between mb-0.5">
                  <span className="text-[9px] font-black text-bkash uppercase tracking-widest">{outfit.category}</span>
                  {selectedId === outfit.id && (
                    <div className="w-1.5 h-1.5 rounded-full bg-bkash animate-ping"></div>
                  )}
                </div>
                <h4 className={`text-xs font-bold truncate ${selectedId === outfit.id ? 'text-white' : 'text-slate-300'}`}>
                  {outfit.name}
                </h4>
              </div>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};

export default OutfitSelector;