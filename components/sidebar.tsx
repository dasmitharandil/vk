import React from 'react';
import { Home, Search, Inbox, Sparkles, ChevronDown, ChevronRight, PanelLeft } from 'lucide-react';
import { Logo } from './logo';

const navItems = [
  { name: 'Home', icon: Home, shortcut: 'H' },
  { name: 'Search', icon: Search, shortcut: '/' },
  { name: 'Inbox', icon: Inbox, shortcut: 'I' },
  { name: 'Create', icon: Sparkles, shortcut: 'C' },
];

const brands = [
  { name: 'Ramp', bg: 'bg-[#d4f849]', text: '/', textColor: 'text-black font-black', active: true },
  { name: 'Brex', bg: 'bg-black', text: 'B', textColor: 'text-white' },
  { name: 'Navan', bg: 'bg-[#ff5a76]', text: 'n', textColor: 'text-white' },
  { name: 'Divvy', bg: 'bg-white border border-gray-200', text: '⠗', textColor: 'text-black' },
  { name: 'Airbase', bg: 'bg-[#ff7a59]', text: 'M', textColor: 'text-white' },
  { name: 'Expensify', bg: 'bg-white border border-gray-200', text: 'E', textColor: 'text-[#00a86b]' },
  { name: 'Coupa', bg: 'bg-[#0072d6]', text: '✳', textColor: 'text-white' },
];

export function Sidebar() {
  return (
    <div className="w-[260px] h-full bg-[#F5F5F5] flex flex-col py-4 px-2">
      {/* Header */}
      <div className="flex justify-between items-center mb-8 px-2">
        <Logo className="text-gray-900" />
        <button className="text-gray-400 hover:text-gray-600 transition-colors p-1.5 rounded-lg hover:bg-gray-200/50">
          <PanelLeft size={18} />
        </button>
      </div>

      {/* Main Nav */}
      <nav className="space-y-1 mb-8">
        {navItems.map((item) => (
          <button
            key={item.name}
            className="w-full flex items-center justify-between px-2 py-2 text-gray-600 hover:bg-gray-100/50 hover:text-gray-900 rounded-lg transition-colors group"
          >
            <div className="flex items-center gap-3">
              <item.icon size={18} className="text-gray-400 group-hover:text-gray-600" />
              <span className="text-sm font-medium">{item.name}</span>
            </div>
            <div className="w-5 h-5 flex items-center justify-center rounded border border-gray-200 bg-gray-50 text-[10px] font-bold text-gray-400">
              {item.shortcut}
            </div>
          </button>
        ))}
      </nav>

      {/* Brands List */}
      <div className="mb-2">
        <button className="w-full flex items-center justify-between px-2 py-1.5 text-gray-900 group">
          <div className="flex items-center gap-2">
            <ChevronDown size={14} className="text-gray-900" />
            <span className="text-sm font-semibold">Brands</span>
          </div>
          <span className="text-gray-400 font-light text-lg leading-none group-hover:text-gray-600">+</span>
        </button>
        
        <div className="mt-1 space-y-0.5">
          {brands.map((brand) => (
            <button
              key={brand.name}
              className={`w-full flex items-center gap-3 px-3 py-1.5 rounded-lg transition-colors ${
                brand.active ? 'bg-gray-100 text-gray-900' : 'text-gray-500 hover:bg-gray-50 hover:text-gray-900'
              }`}
            >
              <div className={`w-5 h-5 rounded-[5px] flex items-center justify-center ${brand.bg} ${brand.textColor}`}>
                <span className="text-[11px] font-bold leading-none select-none">{brand.text}</span>
              </div>
              <span className={`text-sm ${brand.active ? 'font-semibold' : 'font-medium'}`}>
                {brand.name}
              </span>
            </button>
          ))}
        </div>
      </div>

      {/* Other collapsible sections */}
      <div className="mt-4 space-y-1">
        <button className="w-full flex items-center justify-between px-2 py-1.5 text-gray-600 hover:text-gray-900 group">
          <div className="flex items-center gap-2">
            <ChevronRight size={14} className="text-gray-400" />
            <span className="text-sm font-medium">Keyphrases</span>
          </div>
          <span className="text-gray-400 font-light text-lg leading-none group-hover:text-gray-600">+</span>
        </button>
        <button className="w-full flex items-center justify-between px-2 py-1.5 text-gray-600 hover:text-gray-900 group">
          <div className="flex items-center gap-2">
            <ChevronRight size={14} className="text-gray-400" />
            <span className="text-sm font-medium">Domains</span>
          </div>
          <span className="text-gray-400 font-light text-lg leading-none group-hover:text-gray-600">+</span>
        </button>
      </div>
      
      {/* Footer / Watermark placeholder if needed, I'll omit it to keep it clean, or add Profound at bottom */}
      <div className="mt-auto pt-8 px-2 pb-2">
         <div className="flex items-center gap-2">
            <div className="grid grid-cols-2 gap-[2px]">
              <div className="w-1.5 h-1.5 bg-gray-900 rounded-sm" />
              <div className="w-1.5 h-1.5 bg-gray-900 rounded-sm" />
              <div className="w-1.5 h-1.5 bg-gray-900 rounded-sm" />
              <div className="w-1.5 h-1.5" />
            </div>
            <span className="font-bold text-gray-900 text-sm tracking-tight">Profound</span>
         </div>
         <p className="text-xs text-gray-500 font-medium mt-0.5">tryprofound.com</p>
      </div>
    </div>
  );
}
