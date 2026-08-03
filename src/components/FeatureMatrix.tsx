import React, { useState } from 'react';
import { FEATURE_COMPARISON, OLD_APP, NEW_APP } from '../data/features';
import { FeatureItem } from '../types';
import { 
  Search, 
  Filter, 
  CheckCircle2, 
  AlertTriangle, 
  Sparkles, 
  Zap, 
  Layers, 
  TrendingUp, 
  ArrowRight,
  SlidersHorizontal,
  ChevronDown,
  Info
} from 'lucide-react';

export const FeatureMatrix: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [selectedImpact, setSelectedImpact] = useState<string>('All');

  const categories = ['All', ...Array.from(new Set(FEATURE_COMPARISON.map(f => f.category)))];

  const filteredFeatures = FEATURE_COMPARISON.filter(feature => {
    const matchesSearch = 
      feature.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      feature.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
      feature.oldDetails.toLowerCase().includes(searchTerm.toLowerCase()) ||
      feature.newDetails.toLowerCase().includes(searchTerm.toLowerCase());

    const matchesCategory = selectedCategory === 'All' || feature.category === selectedCategory;
    const matchesImpact = selectedImpact === 'All' || feature.impact === selectedImpact;

    return matchesSearch && matchesCategory && matchesImpact;
  });

  const getStatusBadge = (support: FeatureItem['oldSupport'] | FeatureItem['newSupport'], isNew: boolean = false) => {
    switch (support) {
      case 'Full':
        return (
          <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-semibold bg-emerald-500/15 text-emerald-400 border border-emerald-500/30">
            <CheckCircle2 className="w-3 h-3" /> Full
          </span>
        );
      case 'Enhanced':
        return (
          <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-bold bg-indigo-500/20 text-indigo-300 border border-indigo-500/40 shadow-sm">
            <Sparkles className="w-3 h-3 text-indigo-400" /> Enhanced
          </span>
        );
      case 'Partial':
        return (
          <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-medium bg-amber-500/15 text-amber-300 border border-amber-500/30">
            <AlertTriangle className="w-3 h-3" /> Partial
          </span>
        );
      case 'None':
      case 'Legacy':
      default:
        return (
          <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-medium bg-slate-800 text-slate-400 border border-slate-700">
            Not Available
          </span>
        );
    }
  };

  return (
    <div className="space-y-6 pb-12">
      {/* Top Section & Stats Header */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 text-slate-200 shadow-xl space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h2 className="text-xl font-bold text-white flex items-center gap-2">
              <SlidersHorizontal className="w-5 h-5 text-indigo-400" /> Feature Comparison Matrix
            </h2>
            <p className="text-xs text-slate-400 mt-0.5">
              Detailed technical and operational evaluation between Legacy (v1.0) and Improved HH (v2.0)
            </p>
          </div>

          <div className="flex items-center gap-2">
            <div className="bg-slate-950 px-3 py-1.5 rounded-xl border border-slate-800 text-xs text-slate-300">
              Comparing <strong className="text-white">{FEATURE_COMPARISON.length}</strong> core metrics
            </div>
          </div>
        </div>

        {/* Filter Controls Bar */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-3 pt-2 border-t border-slate-800">
          
          {/* Search Input */}
          <div className="md:col-span-5 relative">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Search features, specifications, or HH workflows..."
              className="w-full bg-slate-950 border border-slate-800 rounded-xl pl-9 pr-4 py-2 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-indigo-500 transition-colors"
            />
          </div>

          {/* Category Dropdown/Pills */}
          <div className="md:col-span-4 relative">
            <select
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
              className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-indigo-500 transition-colors cursor-pointer"
            >
              <option value="All">All Categories ({categories.length - 1})</option>
              {categories.filter(c => c !== 'All').map(cat => (
                <option key={cat} value={cat}>{cat}</option>
              ))}
            </select>
          </div>

          {/* Impact Level Dropdown */}
          <div className="md:col-span-3">
            <select
              value={selectedImpact}
              onChange={(e) => setSelectedImpact(e.target.value)}
              className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-indigo-500 transition-colors cursor-pointer"
            >
              <option value="All">All Impact Levels</option>
              <option value="High">High Impact</option>
              <option value="Medium">Medium Impact</option>
              <option value="Low">Low Impact</option>
            </select>
          </div>

        </div>
      </div>

      {/* Feature Comparison Table */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl overflow-hidden shadow-xl">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-slate-950/80 border-b border-slate-800 text-xs font-semibold text-slate-400">
                <th className="py-3.5 px-4 w-1/3 min-w-[240px]">Feature & Scope</th>
                <th className="py-3.5 px-4 w-1/3 min-w-[280px] bg-amber-500/5 text-amber-300 border-l border-r border-slate-800/80">
                  <div className="flex items-center justify-between">
                    <span>Legacy Edition (v1.0)</span>
                    <span className="text-[10px] font-mono text-slate-400">apm-ekp6.vercel.app</span>
                  </div>
                </th>
                <th className="py-3.5 px-4 w-1/3 min-w-[280px] bg-emerald-500/10 text-emerald-300">
                  <div className="flex items-center justify-between">
                    <span className="flex items-center gap-1 font-bold">
                      <Sparkles className="w-3.5 h-3.5 text-emerald-400" /> Improved HH Edition (v2.0)
                    </span>
                    <span className="text-[10px] font-mono text-slate-400">apm-hh-improvement.vercel.app</span>
                  </div>
                </th>
              </tr>
            </thead>

            <tbody className="divide-y divide-slate-800 text-xs text-slate-200">
              {filteredFeatures.length === 0 ? (
                <tr>
                  <td colSpan={3} className="py-12 text-center text-slate-400">
                    <Info className="w-6 h-6 mx-auto mb-2 text-slate-500" />
                    <p className="font-semibold">No features found matching filter criteria</p>
                    <button
                      onClick={() => { setSearchTerm(''); setSelectedCategory('All'); setSelectedImpact('All'); }}
                      className="mt-2 text-xs text-indigo-400 hover:underline"
                    >
                      Reset Filters
                    </button>
                  </td>
                </tr>
              ) : (
                filteredFeatures.map((feature) => (
                  <tr key={feature.id} className="hover:bg-slate-800/40 transition-colors">
                    
                    {/* Column 1: Feature Info */}
                    <td className="py-4 px-4 align-top space-y-1.5">
                      <div className="flex items-center gap-2">
                        <span className="text-[10px] font-bold text-indigo-400 uppercase tracking-wider">
                          {feature.category}
                        </span>
                        <span className={`text-[9px] font-bold px-1.5 py-0.2 rounded ${
                          feature.impact === 'High' ? 'bg-indigo-500/20 text-indigo-300' : 'bg-slate-800 text-slate-400'
                        }`}>
                          {feature.impact} Impact
                        </span>
                      </div>

                      <h4 className="text-sm font-bold text-white">{feature.name}</h4>
                      <p className="text-slate-400 text-xs leading-normal">{feature.description}</p>

                      <div className="pt-1">
                        <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded border border-emerald-500/20">
                          <Zap className="w-3 h-3" /> {feature.improvementScope}
                        </span>
                      </div>
                    </td>

                    {/* Column 2: Old Version Details */}
                    <td className="py-4 px-4 align-top space-y-2 bg-amber-500/[0.02] border-l border-r border-slate-800/80">
                      <div className="flex items-center justify-between">
                        {getStatusBadge(feature.oldSupport)}
                      </div>
                      <p className="text-slate-300 leading-relaxed">{feature.oldDetails}</p>
                    </td>

                    {/* Column 3: New Version Details */}
                    <td className="py-4 px-4 align-top space-y-2 bg-emerald-500/[0.04]">
                      <div className="flex items-center justify-between">
                        {getStatusBadge(feature.newSupport, true)}
                      </div>
                      <p className="text-slate-100 font-medium leading-relaxed">{feature.newDetails}</p>
                    </td>

                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
