'use client';
import React, { useState } from 'react';
import { ChevronLeft, Bot, Sparkles, MessageSquare, LayoutDashboard, BarChart2, TrendingUp, ChevronRight, PenTool, LayoutTemplate, Plus, Layers, PlaySquare, Wand2 } from 'lucide-react';
import { Gauge } from './gauge';
import { MentionsChart } from './mentions-chart';

export function DashboardContent() {
  const [activeTab, setActiveTab] = useState('Overview');

  return (
    <div className="flex-1 h-full flex flex-col min-w-0 bg-white md:rounded-2xl relative overflow-hidden">
      {/* Header */}
      <header className="flex items-center gap-3 px-8 py-6 border-b border-gray-100">
        <button className="text-gray-400 hover:text-gray-600 transition-colors">
          <ChevronLeft size={20} strokeWidth={2.5} />
        </button>
        <div className="w-6 h-6 rounded-[6px] flex items-center justify-center bg-[#d4f849] text-black">
          <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
            <line x1="22" y1="2" x2="2" y2="22"></line>
          </svg>
        </div>
        <h1 className="text-lg font-bold text-gray-900 tracking-tight">Ramp Inc.</h1>
      </header>

      {/* Scrollable Content */}
      <div className="flex-1 overflow-auto p-8">
        <div className="max-w-5xl mx-auto pb-12">
          
          {/* Segmented Pill Tabs */}
          <div className="flex items-center gap-1 bg-gray-100 p-1 rounded-lg w-fit mb-8">
            <button 
              onClick={() => setActiveTab('Overview')}
              className={`flex items-center gap-2 px-3 py-1.5 text-sm font-semibold rounded-md transition-all duration-200 ${
                activeTab === 'Overview' 
                  ? 'bg-white text-indigo-600 shadow-sm' 
                  : 'text-gray-600 hover:text-gray-900'
              }`}
            >
              <LayoutDashboard size={16} className={activeTab === 'Overview' ? 'text-indigo-600' : 'text-gray-400'} />
              Overview
            </button>
            <button 
              onClick={() => setActiveTab('Mentions')}
              className={`flex items-center gap-2 px-3 py-1.5 text-sm font-semibold rounded-md transition-all duration-200 ${
                activeTab === 'Mentions' 
                  ? 'bg-white text-indigo-600 shadow-sm' 
                  : 'text-gray-600 hover:text-gray-900'
              }`}
            >
              <BarChart2 size={16} className={activeTab === 'Mentions' ? 'text-indigo-600' : 'text-gray-400'} />
              Mentions
            </button>
            <button 
              onClick={() => setActiveTab('AI Visibility')}
              className={`flex items-center gap-2 px-3 py-1.5 text-sm font-semibold rounded-md transition-all duration-200 ${
                activeTab === 'AI Visibility' 
                  ? 'bg-white text-indigo-600 shadow-sm' 
                  : 'text-gray-600 hover:text-gray-900'
              }`}
            >
              <Sparkles size={16} className={activeTab === 'AI Visibility' ? 'text-indigo-600' : 'text-gray-400'} />
              AI Visibility
            </button>
          </div>

          {activeTab === 'Overview' && (
            <div className="space-y-8">
              {/* Row 1: Visibility Metrics */}
              <section>
            <h2 className="text-base font-semibold text-gray-900 mb-4">Visibility</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              
              {/* ChatGPT Card */}
              <div className="bg-white rounded-2xl border border-gray-200/80 shadow-sm p-6 flex flex-col">
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center gap-2">
                    <Bot size={18} className="text-gray-700" />
                    <span className="text-sm font-bold text-gray-900">ChatGPT</span>
                  </div>
                  <span className="text-[11px] font-semibold text-gray-400 uppercase tracking-wider">Past 30 Days</span>
                </div>
                
                <Gauge value={81} trend={7.5} isPositive={true} />
                
                <p className="text-sm text-gray-800 leading-relaxed mt-4 font-medium">
                  Visibility in ChatGPT remains strong, driven by frequent mentions in corporate finance and fintech-related queries. Alignment with trending topics continues to boost engagement.
                </p>
              </div>

              {/* Claude Card (Added to make full dashboard) */}
              <div className="bg-white rounded-2xl border border-gray-200/80 shadow-sm p-6 flex flex-col">
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center gap-2">
                    <Sparkles size={18} className="text-purple-600" />
                    <span className="text-sm font-bold text-gray-900">Claude</span>
                  </div>
                  <span className="text-[11px] font-semibold text-gray-400 uppercase tracking-wider">Past 30 Days</span>
                </div>
                
                <Gauge value={64} trend={2.1} isPositive={true} />
                
                <p className="text-sm text-gray-800 leading-relaxed mt-4 font-medium">
                  Claude visibility is steadily growing in analytical queries. Focus on detailed whitepapers and technical blog posts has improved contextual retrieval.
                </p>
              </div>

              {/* Perplexity Card (Added to make full dashboard) */}
              <div className="bg-white rounded-2xl border border-gray-200/80 shadow-sm p-6 flex flex-col">
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center gap-2">
                    <MessageSquare size={18} className="text-blue-600" />
                    <span className="text-sm font-bold text-gray-900">Perplexity</span>
                  </div>
                  <span className="text-[11px] font-semibold text-gray-400 uppercase tracking-wider">Past 30 Days</span>
                </div>
                
                <Gauge value={42} trend={1.4} isPositive={false} />
                
                <p className="text-sm text-gray-800 leading-relaxed mt-4 font-medium">
                  Visibility dropped slightly in live search queries. Increasing structured data and recent news coverage can help regain positioning in real-time answers.
                </p>
              </div>

            </div>
          </section>

          {/* Row 2: Mentions Area Chart */}
          <section>
            <div className="bg-white rounded-2xl border border-gray-200/80 shadow-sm p-6">
              <h2 className="text-base font-semibold text-gray-900 mb-2">Volume of mentions</h2>
              <MentionsChart />
            </div>
          </section>
            </div>
          )}

          {activeTab === 'Mentions' && (
            <div className="flex flex-col items-center justify-center pt-16 pb-24 h-full">
              <h2 className="text-[22px] font-semibold text-gray-900 mb-2">Promote your first product</h2>
              <p className="text-[15px] text-gray-500 text-center max-w-[600px] mb-16">
                Define your product, let AI stage it in scroll-stopping slides, and you have a TikTok-ready post in under two minutes.
              </p>
              
              <div className="flex items-center gap-4">
                {/* Step 1 */}
                <div className="relative">
                  <div className="absolute -top-3 left-1/2 -translate-x-1/2 w-6 h-6 bg-white border border-gray-200 rounded-full flex items-center justify-center text-[11px] font-semibold text-gray-500 shadow-sm z-10">
                    1
                  </div>
                  <div className="w-[240px] h-[240px] bg-white border border-gray-200 rounded-3xl p-6 flex flex-col items-center justify-center text-center shadow-[0_2px_10px_rgba(0,0,0,0.02)]">
                    <div className="w-16 h-16 rounded-full bg-indigo-50 text-indigo-500 flex items-center justify-center mb-6">
                      <Layers size={28} strokeWidth={1.5} />
                    </div>
                    <h3 className="font-semibold text-gray-900 text-base mb-2">Define your product</h3>
                    <p className="text-sm text-gray-500">Name it once, AI reuses it everywhere.</p>
                  </div>
                </div>

                <ChevronRight className="text-gray-300" size={24} strokeWidth={1.5} />

                {/* Step 2 */}
                <div className="relative">
                  <div className="absolute -top-3 left-1/2 -translate-x-1/2 w-6 h-6 bg-white border border-gray-200 rounded-full flex items-center justify-center text-[11px] font-semibold text-gray-500 shadow-sm z-10">
                    2
                  </div>
                  <div className="w-[240px] h-[240px] bg-white border border-gray-200 rounded-3xl p-6 flex flex-col items-center justify-center text-center shadow-[0_2px_10px_rgba(0,0,0,0.02)]">
                    <div className="w-16 h-16 rounded-full bg-purple-50 text-purple-500 flex items-center justify-center mb-6">
                      <Wand2 size={28} strokeWidth={1.5} />
                    </div>
                    <h3 className="font-semibold text-gray-900 text-base mb-2">Make it yours</h3>
                    <p className="text-sm text-gray-500">Swap the text and images.</p>
                  </div>
                </div>

                <ChevronRight className="text-gray-300" size={24} strokeWidth={1.5} />

                {/* Step 3 */}
                <div className="relative">
                  <div className="absolute -top-3 left-1/2 -translate-x-1/2 w-6 h-6 bg-white border border-gray-200 rounded-full flex items-center justify-center text-[11px] font-semibold text-gray-500 shadow-sm z-10">
                    3
                  </div>
                  <div className="w-[240px] h-[240px] bg-white border border-gray-200 rounded-3xl p-6 flex flex-col items-center justify-center text-center shadow-[0_2px_10px_rgba(0,0,0,0.02)]">
                    <div className="w-16 h-16 rounded-full bg-violet-50 text-violet-500 flex items-center justify-center mb-6">
                      <PlaySquare size={28} strokeWidth={1.5} />
                    </div>
                    <h3 className="font-semibold text-gray-900 text-base mb-2">Post in a tap</h3>
                    <p className="text-sm text-gray-500">Straight to TikTok, on autopilot.</p>
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-3 mt-12">
                <button className="flex items-center gap-2 bg-[#765bf5] hover:bg-[#6849ef] text-white px-5 py-2.5 rounded-full text-sm font-medium transition-colors">
                  <LayoutTemplate size={18} />
                  Browse templates
                </button>
                <button className="flex items-center gap-2 bg-[#765bf5] hover:bg-[#6849ef] text-white px-5 py-2.5 rounded-full text-sm font-medium transition-colors">
                  <Plus size={18} />
                  New slideshow
                </button>
              </div>
            </div>
          )}

          {activeTab === 'AI Visibility' && (
             <div className="flex flex-col items-center justify-center pt-20 h-full text-gray-400">
               <Sparkles size={48} strokeWidth={1} className="mb-4 opacity-50" />
               <p className="text-lg font-medium">AI Visibility data is populating...</p>
             </div>
          )}

        </div>
      </div>
    </div>
  );
}
