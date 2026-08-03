import React, { useState } from 'react';
import { ViewMode } from './types';
import { Header } from './components/Header';
import { OverviewHub } from './components/OverviewHub';
import { SideBySideCompare } from './components/SideBySideCompare';
import { FeatureMatrix } from './components/FeatureMatrix';
import { ReleaseChangelog } from './components/ReleaseChangelog';
import { OLD_APP, NEW_APP } from './data/features';
import { Layers, Sparkles, ExternalLink, Columns2 } from 'lucide-react';

export default function App() {
  const [currentView, setCurrentView] = useState<ViewMode>('overview');

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col font-sans selection:bg-indigo-600 selection:text-white">
      {/* Top Sticky Portal Navigation */}
      <Header 
        currentView={currentView} 
        onViewChange={(view) => setCurrentView(view)} 
      />

      {/* Main Content Viewport */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 pt-6 pb-12">
        {currentView === 'overview' && (
          <OverviewHub onSelectView={(view) => setCurrentView(view)} />
        )}

        {currentView === 'side-by-side' && (
          <SideBySideCompare />
        )}

        {currentView === 'feature-matrix' && (
          <FeatureMatrix />
        )}

        {currentView === 'changelog' && (
          <ReleaseChangelog />
        )}
      </main>

      {/* Footer Section */}
      <footer className="bg-slate-900 border-t border-slate-800 py-8 text-xs text-slate-400">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 rounded-lg bg-indigo-600 flex items-center justify-center text-white">
              <Layers className="w-3.5 h-3.5" />
            </div>
            <span className="font-bold text-slate-200">APM Version Comparison Portal</span>
            <span className="text-slate-600">•</span>
            <span className="text-slate-400">Side-by-Side Dual Release Evaluator</span>
          </div>

          <div className="flex flex-wrap items-center gap-4 text-xs">
            <a 
              href={OLD_APP.url} 
              target="_blank" 
              rel="noopener noreferrer" 
              className="text-slate-400 hover:text-amber-300 flex items-center gap-1 transition-colors"
            >
              <span>Legacy Build (v1.0)</span>
              <ExternalLink className="w-3 h-3" />
            </a>

            <a 
              href={NEW_APP.url} 
              target="_blank" 
              rel="noopener noreferrer" 
              className="text-slate-400 hover:text-emerald-300 flex items-center gap-1 transition-colors"
            >
              <span>Improved HH Build (v2.0)</span>
              <ExternalLink className="w-3 h-3" />
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
