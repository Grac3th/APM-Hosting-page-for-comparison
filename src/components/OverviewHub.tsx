import React, { useState } from 'react';
import { ViewMode } from '../types';
import { OLD_APP, NEW_APP, FEATURE_COMPARISON } from '../data/features';
import { 
  ExternalLink, 
  Columns2, 
  Sparkles, 
  Zap, 
  CheckCircle2, 
  AlertCircle, 
  ArrowRight, 
  ShieldCheck, 
  Activity, 
  Gauge, 
  Sliders, 
  Layers,
  ArrowLeftRight,
  TrendingUp,
  Clock
} from 'lucide-react';

interface OverviewHubProps {
  onSelectView: (view: ViewMode) => void;
}

export const OverviewHub: React.FC<OverviewHubProps> = ({ onSelectView }) => {
  const [activeHighlightTab, setActiveHighlightTab] = useState<'all' | 'new-only' | 'hh-specific'>('all');

  const filteredFeatures = FEATURE_COMPARISON.filter(f => {
    if (activeHighlightTab === 'new-only') return f.newSupport === 'Enhanced' || f.newSupport === 'Full';
    if (activeHighlightTab === 'hh-specific') return f.category === 'HH Specific Enhancements';
    return true;
  });

  return (
    <div className="space-y-8 pb-12">
      {/* Hero Welcome Banner */}
      <section className="relative overflow-hidden rounded-3xl bg-gradient-to-b from-slate-900 via-slate-900/90 to-slate-950 border border-slate-800 p-6 sm:p-10 text-white shadow-2xl">
        <div className="absolute -top-24 -right-24 w-96 h-96 bg-indigo-600/20 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute -bottom-24 -left-24 w-96 h-96 bg-emerald-600/15 rounded-full blur-3xl pointer-events-none" />

        <div className="relative z-10 max-w-4xl space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold bg-indigo-500/15 text-indigo-300 border border-indigo-500/30">
            <Sparkles className="w-3.5 h-3.5 text-indigo-400" />
            <span>Dual Version Portal & Live Evaluation</span>
          </div>

          <h2 className="text-2xl sm:text-4xl font-extrabold tracking-tight text-white leading-tight">
            APM Web Application <br className="hidden sm:inline" />
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-indigo-400 via-blue-300 to-emerald-400">
              Legacy vs Improved HH Edition
            </span>
          </h2>

          <p className="text-sm sm:text-base text-slate-300 leading-relaxed max-w-3xl">
            Welcome to the official holding environment. This page gives you seamless access to compare both the legacy baseline build and the latest HH improvement release of the APM platform in real time.
          </p>

          <div className="flex flex-wrap items-center gap-3 pt-2">
            <button
              onClick={() => onSelectView('side-by-side')}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-bold bg-indigo-600 hover:bg-indigo-500 text-white shadow-lg shadow-indigo-600/30 transition-all transform active:scale-95"
            >
              <Columns2 className="w-4 h-4 text-emerald-300" />
              <span>Launch Live Side-by-Side View</span>
              <ArrowRight className="w-4 h-4" />
            </button>

            <button
              onClick={() => onSelectView('feature-matrix')}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-semibold bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 transition-all"
            >
              <ArrowLeftRight className="w-4 h-4 text-indigo-400" />
              <span>Explore Feature Matrix</span>
            </button>
          </div>
        </div>
      </section>

      {/* Primary Version Cards Side-by-Side */}
      <section className="grid grid-cols-1 md:grid-cols-2 gap-6">
        
        {/* OLD VERSION CARD */}
        <div className="relative rounded-2xl bg-slate-900/80 border border-slate-800 p-6 flex flex-col justify-between space-y-6 hover:border-slate-700 transition-all shadow-xl">
          <div className="space-y-4">
            <div className="flex items-center justify-between gap-2">
              <span className="px-3 py-1 rounded-full text-xs font-semibold bg-amber-500/15 text-amber-300 border border-amber-500/30">
                {OLD_APP.badgeText}
              </span>
              <span className="text-xs text-slate-400 flex items-center gap-1">
                <Clock className="w-3 h-3 text-slate-500" /> {OLD_APP.releaseDate}
              </span>
            </div>

            <div>
              <h3 className="text-xl font-bold text-white flex items-center gap-2">
                {OLD_APP.title}
              </h3>
              <p className="text-xs font-mono text-amber-400/80 mt-1">{OLD_APP.versionTag}</p>
            </div>

            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
              {OLD_APP.description}
            </p>

            <div className="space-y-2 pt-2 border-t border-slate-800/80">
              <h4 className="text-xs font-semibold text-slate-400 uppercase tracking-wider">
                Key Baseline Features
              </h4>
              <ul className="space-y-1.5 text-xs text-slate-300">
                {OLD_APP.highlights.map((item, idx) => (
                  <li key={idx} className="flex items-start gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-amber-400 mt-1.5 shrink-0" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="pt-4 border-t border-slate-800 space-y-3">
            <div className="bg-slate-950/60 p-2.5 rounded-xl border border-slate-800/80 text-xs flex items-center justify-between text-slate-400">
              <span className="truncate font-mono">{OLD_APP.url}</span>
              <span className="inline-flex items-center gap-1 text-emerald-400 font-medium shrink-0">
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" /> Live
              </span>
            </div>

            <div className="grid grid-cols-2 gap-2">
              <a
                href={OLD_APP.url}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-xl text-xs font-semibold bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 transition-colors"
              >
                <span>Launch Direct</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>

              <button
                onClick={() => onSelectView('side-by-side')}
                className="w-full inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-xl text-xs font-semibold bg-amber-500/10 hover:bg-amber-500/20 text-amber-300 border border-amber-500/30 transition-colors"
              >
                <Columns2 className="w-3.5 h-3.5" />
                <span>Split Compare</span>
              </button>
            </div>
          </div>
        </div>

        {/* NEW VERSION CARD (IMPROVED HH) */}
        <div className="relative rounded-2xl bg-slate-900/90 border-2 border-indigo-500/40 p-6 flex flex-col justify-between space-y-6 hover:border-indigo-500/70 transition-all shadow-2xl shadow-indigo-500/10">
          <div className="absolute -top-3 right-6 px-3 py-0.5 rounded-full text-xs font-bold bg-gradient-to-r from-indigo-500 to-emerald-500 text-white shadow-md">
            RECOMMENDED VERSION
          </div>

          <div className="space-y-4">
            <div className="flex items-center justify-between gap-2">
              <span className="px-3 py-1 rounded-full text-xs font-bold bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 flex items-center gap-1">
                <Sparkles className="w-3 h-3 text-emerald-400" />
                {NEW_APP.badgeText}
              </span>
              <span className="text-xs text-slate-400 flex items-center gap-1">
                <Clock className="w-3 h-3 text-slate-500" /> {NEW_APP.releaseDate}
              </span>
            </div>

            <div>
              <h3 className="text-xl font-bold text-white flex items-center gap-2">
                {NEW_APP.title}
              </h3>
              <p className="text-xs font-mono text-emerald-400 font-semibold mt-1">{NEW_APP.versionTag}</p>
            </div>

            <p className="text-xs sm:text-sm text-slate-200 leading-relaxed">
              {NEW_APP.description}
            </p>

            <div className="space-y-2 pt-2 border-t border-slate-800/80">
              <h4 className="text-xs font-semibold text-emerald-400 uppercase tracking-wider flex items-center gap-1.5">
                <Zap className="w-3.5 h-3.5" /> Major Improvements
              </h4>
              <ul className="space-y-1.5 text-xs text-slate-200">
                {NEW_APP.highlights.map((item, idx) => (
                  <li key={idx} className="flex items-start gap-2">
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="pt-4 border-t border-slate-800 space-y-3">
            <div className="bg-slate-950/80 p-2.5 rounded-xl border border-indigo-500/20 text-xs flex items-center justify-between text-slate-300">
              <span className="truncate font-mono">{NEW_APP.url}</span>
              <span className="inline-flex items-center gap-1 text-emerald-400 font-medium shrink-0">
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" /> Active
              </span>
            </div>

            <div className="grid grid-cols-2 gap-2">
              <a
                href={NEW_APP.url}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-xl text-xs font-bold bg-emerald-600 hover:bg-emerald-500 text-white shadow-md shadow-emerald-600/30 transition-colors"
              >
                <span>Launch HH App</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>

              <button
                onClick={() => onSelectView('side-by-side')}
                className="w-full inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-xl text-xs font-bold bg-indigo-600 hover:bg-indigo-500 text-white shadow-md shadow-indigo-600/30 transition-colors"
              >
                <Columns2 className="w-3.5 h-3.5" />
                <span>Live Split View</span>
              </button>
            </div>
          </div>
        </div>

      </section>

      {/* Metrics & Performance Difference Banner */}
      <section className="bg-slate-900/60 border border-slate-800 rounded-2xl p-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
          <div>
            <h3 className="text-base font-bold text-white flex items-center gap-2">
              <Gauge className="w-5 h-5 text-indigo-400" /> Key Performance & Capability Benchmarks
            </h3>
            <p className="text-xs text-slate-400 mt-0.5">
              Quantifiable metrics comparison between Old vs New versions
            </p>
          </div>

          <button
            onClick={() => onSelectView('feature-matrix')}
            className="text-xs text-indigo-400 hover:text-indigo-300 font-medium flex items-center gap-1 self-start sm:self-auto"
          >
            <span>Full 8-Metric Comparison Matrix</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="bg-slate-950/70 p-4 rounded-xl border border-slate-800/80 space-y-1">
            <span className="text-xs text-slate-400">Load Speed Improvement</span>
            <div className="text-2xl font-extrabold text-emerald-400 flex items-center gap-1.5">
              +45% <TrendingUp className="w-5 h-5 text-emerald-400" />
            </div>
            <p className="text-[11px] text-slate-500">Faster client hydration & chunking</p>
          </div>

          <div className="bg-slate-950/70 p-4 rounded-xl border border-slate-800/80 space-y-1">
            <span className="text-xs text-slate-400">HH Workflow Customizations</span>
            <div className="text-2xl font-extrabold text-indigo-400 flex items-center gap-1.5">
              Dedicated <CheckCircle2 className="w-5 h-5 text-indigo-400" />
            </div>
            <p className="text-[11px] text-slate-500">Tailored action shortcuts & routes</p>
          </div>

          <div className="bg-slate-950/70 p-4 rounded-xl border border-slate-800/80 space-y-1">
            <span className="text-xs text-slate-400">Mobile Layout Ergonomics</span>
            <div className="text-2xl font-extrabold text-blue-400 flex items-center gap-1.5">
              Fluid Card <Layers className="w-5 h-5 text-blue-400" />
            </div>
            <p className="text-[11px] text-slate-500">Responsive grid replaces static tables</p>
          </div>

          <div className="bg-slate-950/70 p-4 rounded-xl border border-slate-800/80 space-y-1">
            <span className="text-xs text-slate-400">Interactive Filtering</span>
            <div className="text-2xl font-extrabold text-amber-400 flex items-center gap-1.5">
              Real-Time <Sliders className="w-5 h-5 text-amber-400" />
            </div>
            <p className="text-[11px] text-slate-500">Multi-axis range sliders & chart zoom</p>
          </div>
        </div>
      </section>

      {/* Feature Preview Snapshot List */}
      <section className="bg-slate-900/60 border border-slate-800 rounded-2xl p-6 space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h3 className="text-base font-bold text-white flex items-center gap-2">
              <Activity className="w-5 h-5 text-emerald-400" />
              Side-by-Side Feature Highlights
            </h3>
            <p className="text-xs text-slate-400 mt-0.5">
              Quick comparison preview across key operational areas
            </p>
          </div>

          <div className="flex items-center gap-1.5 bg-slate-950/80 p-1 rounded-xl border border-slate-800">
            <button
              onClick={() => setActiveHighlightTab('all')}
              className={`px-3 py-1 rounded-lg text-xs font-medium transition-colors ${
                activeHighlightTab === 'all' ? 'bg-indigo-600 text-white' : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              All Features
            </button>
            <button
              onClick={() => setActiveHighlightTab('hh-specific')}
              className={`px-3 py-1 rounded-lg text-xs font-medium transition-colors ${
                activeHighlightTab === 'hh-specific' ? 'bg-indigo-600 text-white' : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              HH Specific
            </button>
            <button
              onClick={() => setActiveHighlightTab('new-only')}
              className={`px-3 py-1 rounded-lg text-xs font-medium transition-colors ${
                activeHighlightTab === 'new-only' ? 'bg-indigo-600 text-white' : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              Enhanced Only
            </button>
          </div>
        </div>

        <div className="divide-y divide-slate-800/80">
          {filteredFeatures.slice(0, 5).map((feature) => (
            <div key={feature.id} className="py-4 first:pt-0 last:pb-0 grid grid-cols-1 md:grid-cols-12 gap-4 items-center">
              <div className="md:col-span-4 space-y-1">
                <span className="text-[10px] font-bold text-indigo-400 uppercase tracking-wider">
                  {feature.category}
                </span>
                <h4 className="text-sm font-bold text-white">{feature.name}</h4>
                <p className="text-xs text-slate-400 leading-normal">{feature.description}</p>
              </div>

              {/* Old Spec */}
              <div className="md:col-span-4 bg-slate-950/60 p-3 rounded-xl border border-slate-800/60 text-xs space-y-1">
                <div className="flex items-center justify-between text-slate-400">
                  <span className="font-semibold text-amber-400">Legacy (v1.0)</span>
                  <span className="text-[10px] px-2 py-0.5 rounded bg-slate-800 text-slate-300">
                    {feature.oldSupport}
                  </span>
                </div>
                <p className="text-slate-300">{feature.oldDetails}</p>
              </div>

              {/* New Spec */}
              <div className="md:col-span-4 bg-slate-950/90 p-3 rounded-xl border border-indigo-500/30 text-xs space-y-1">
                <div className="flex items-center justify-between">
                  <span className="font-bold text-emerald-400">Improved HH (v2.0)</span>
                  <span className="text-[10px] px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-300 font-semibold">
                    {feature.newSupport}
                  </span>
                </div>
                <p className="text-slate-200">{feature.newDetails}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

    </div>
  );
};
