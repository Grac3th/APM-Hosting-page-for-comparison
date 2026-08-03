import React from 'react';
import { CHANGELOG_ITEMS, OLD_APP, NEW_APP } from '../data/features';
import { 
  FileText, 
  Sparkles, 
  CheckCircle2, 
  GitBranch, 
  ExternalLink, 
  HelpCircle,
  ArrowRight
} from 'lucide-react';

export const ReleaseChangelog: React.FC = () => {
  return (
    <div className="space-y-8 pb-12">
      {/* Header Banner */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 text-slate-200 shadow-xl space-y-3">
        <div className="flex items-center gap-3">
          <div className="p-2 rounded-xl bg-indigo-600/20 text-indigo-400 border border-indigo-500/30">
            <FileText className="w-5 h-5" />
          </div>
          <div>
            <h2 className="text-xl font-bold text-white">Release Highlights & Deployment Logs</h2>
            <p className="text-xs text-slate-400">
              Overview of release history, architectural upgrades, and migration updates
            </p>
          </div>
        </div>
      </div>

      {/* Changelog Timeline */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        
        {/* NEW VERSION HIGHLIGHTS */}
        <div className="bg-slate-900 border-2 border-emerald-500/30 rounded-2xl p-6 space-y-4 shadow-xl">
          <div className="flex items-center justify-between gap-2 border-b border-slate-800 pb-3">
            <div className="flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-pulse" />
              <h3 className="text-base font-bold text-white flex items-center gap-1.5">
                {NEW_APP.title}
                <Sparkles className="w-4 h-4 text-emerald-400" />
              </h3>
            </div>
            <span className="text-xs font-mono text-emerald-400 font-semibold">{NEW_APP.versionTag}</span>
          </div>

          <div className="space-y-3 text-xs text-slate-200">
            <h4 className="font-semibold text-slate-400 uppercase text-[11px] tracking-wider">
              Release Changelog & Optimizations
            </h4>
            <ul className="space-y-2.5">
              {CHANGELOG_ITEMS[0].changes.map((change, i) => (
                <li key={i} className="flex items-start gap-2 bg-slate-950/60 p-2.5 rounded-xl border border-emerald-500/20">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                  <span>{change}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="pt-2">
            <a
              href={NEW_APP.url}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl text-xs font-bold bg-emerald-600 hover:bg-emerald-500 text-white shadow-md shadow-emerald-600/20 transition-colors"
            >
              <span>Access HH Improvement Build</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>

        {/* OLD VERSION BASELINE */}
        <div className="bg-slate-900/80 border border-slate-800 rounded-2xl p-6 space-y-4 shadow-xl">
          <div className="flex items-center justify-between gap-2 border-b border-slate-800 pb-3">
            <div className="flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-amber-400" />
              <h3 className="text-base font-bold text-white">{OLD_APP.title}</h3>
            </div>
            <span className="text-xs font-mono text-amber-400">{OLD_APP.versionTag}</span>
          </div>

          <div className="space-y-3 text-xs text-slate-300">
            <h4 className="font-semibold text-slate-400 uppercase text-[11px] tracking-wider">
              Legacy Baseline Log
            </h4>
            <ul className="space-y-2.5">
              {CHANGELOG_ITEMS[1].changes.map((change, i) => (
                <li key={i} className="flex items-start gap-2 bg-slate-950/60 p-2.5 rounded-xl border border-slate-800">
                  <GitBranch className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
                  <span>{change}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="pt-2">
            <a
              href={OLD_APP.url}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl text-xs font-semibold bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 transition-colors"
            >
              <span>Access Legacy Build</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>

      </div>

      {/* Frequently Asked Questions */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 space-y-4">
        <h3 className="text-base font-bold text-white flex items-center gap-2">
          <HelpCircle className="w-5 h-5 text-indigo-400" /> Frequently Asked Questions
        </h3>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs text-slate-300">
          <div className="bg-slate-950/70 p-4 rounded-xl border border-slate-800 space-y-1">
            <h4 className="font-bold text-white">Why are two separate URLs provided?</h4>
            <p className="text-slate-400 leading-relaxed">
              The legacy URL (<code className="text-amber-300 font-mono">apm-ekp6.vercel.app</code>) preserves the baseline production environment for reference, while the improvement URL (<code className="text-emerald-300 font-mono">apm-hh-improvement.vercel.app</code>) contains the latest HH optimizations and UI enhancements.
            </p>
          </div>

          <div className="bg-slate-950/70 p-4 rounded-xl border border-slate-800 space-y-1">
            <h4 className="font-bold text-white">How do I test both side-by-side?</h4>
            <p className="text-slate-400 leading-relaxed">
              Click the <strong>Live Split View</strong> tab in the navigation bar to render both web applications in dual responsive viewports simultaneously.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
