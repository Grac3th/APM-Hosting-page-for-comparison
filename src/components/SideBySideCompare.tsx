import React, { useState } from 'react';
import { OLD_APP, NEW_APP } from '../data/features';
import { DevicePreset } from '../types';
import { 
  Columns2, 
  RotateCw, 
  ExternalLink, 
  Smartphone, 
  Tablet, 
  Monitor, 
  Maximize2, 
  Copy, 
  Check, 
  Sparkles, 
  AlertCircle,
  Eye,
  Sliders,
  Sparkle
} from 'lucide-react';

export const SideBySideCompare: React.FC = () => {
  const [splitRatio, setSplitRatio] = useState<'50-50' | '70-30' | '30-70' | 'old-only' | 'new-only'>('50-50');
  const [devicePreset, setDevicePreset] = useState<DevicePreset>('responsive');
  const [oldFrameKey, setOldFrameKey] = useState<number>(1);
  const [newFrameKey, setNewFrameKey] = useState<number>(1);
  const [zoomLevel, setZoomLevel] = useState<number>(100);
  const [copiedUrl, setCopiedUrl] = useState<string | null>(null);

  const handleCopyUrl = (url: string) => {
    navigator.clipboard.writeText(url);
    setCopiedUrl(url);
    setTimeout(() => setCopiedUrl(null), 2000);
  };

  const handleReloadOld = () => setOldFrameKey(prev => prev + 1);
  const handleReloadNew = () => setNewFrameKey(prev => prev + 1);
  const handleReloadBoth = () => {
    setOldFrameKey(prev => prev + 1);
    setNewFrameKey(prev => prev + 1);
  };

  // Get CSS width styles based on split ratio
  const getContainerWidths = () => {
    switch (splitRatio) {
      case 'old-only':
        return { oldWidth: 'w-full', newWidth: 'hidden' };
      case 'new-only':
        return { oldWidth: 'hidden', newWidth: 'w-full' };
      case '70-30':
        return { oldWidth: 'w-full lg:w-[70%]', newWidth: 'w-full lg:w-[30%]' };
      case '30-70':
        return { oldWidth: 'w-full lg:w-[30%]', newWidth: 'w-full lg:w-[70%]' };
      case '50-50':
      default:
        return { oldWidth: 'w-full lg:w-1/2', newWidth: 'w-full lg:w-1/2' };
    }
  };

  // Get max width style for device viewport presets
  const getDeviceWidthClass = () => {
    switch (devicePreset) {
      case 'mobile':
        return 'max-w-[375px] mx-auto';
      case 'tablet':
        return 'max-w-[768px] mx-auto';
      case 'desktop':
        return 'max-w-[1280px] mx-auto';
      case 'responsive':
      default:
        return 'w-full';
    }
  };

  const { oldWidth, newWidth } = getContainerWidths();

  return (
    <div className="space-y-4 pb-12">
      {/* Top Controls Toolbar */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-4 text-slate-200 shadow-xl space-y-4">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          
          {/* Left Title & Status */}
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-xl bg-indigo-600/20 text-indigo-400 border border-indigo-500/30">
              <Columns2 className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-base font-bold text-white flex items-center gap-2">
                Side-by-Side Live Comparison
              </h2>
              <p className="text-xs text-slate-400">
                Interactive real-time preview of Legacy (Left) vs Improved HH Edition (Right)
              </p>
            </div>
          </div>

          {/* Center Split Screen Ratio Toggles */}
          <div className="flex items-center gap-1.5 bg-slate-950 p-1.5 rounded-xl border border-slate-800 self-start lg:self-auto overflow-x-auto max-w-full">
            <span className="text-[11px] font-semibold text-slate-400 px-2 flex items-center gap-1 shrink-0">
              <Eye className="w-3.5 h-3.5" /> View Mode:
            </span>

            <button
              onClick={() => setSplitRatio('50-50')}
              className={`px-3 py-1 rounded-lg text-xs font-semibold transition-all shrink-0 ${
                splitRatio === '50-50'
                  ? 'bg-indigo-600 text-white shadow-sm'
                  : 'text-slate-400 hover:text-slate-200 hover:bg-slate-900'
              }`}
            >
              50 / 50 Dual
            </button>

            <button
              onClick={() => setSplitRatio('30-70')}
              className={`px-3 py-1 rounded-lg text-xs font-semibold transition-all shrink-0 ${
                splitRatio === '30-70'
                  ? 'bg-indigo-600 text-white shadow-sm'
                  : 'text-slate-400 hover:text-slate-200 hover:bg-slate-900'
              }`}
            >
              Focus New (30/70)
            </button>

            <button
              onClick={() => setSplitRatio('70-30')}
              className={`px-3 py-1 rounded-lg text-xs font-semibold transition-all shrink-0 ${
                splitRatio === '70-30'
                  ? 'bg-indigo-600 text-white shadow-sm'
                  : 'text-slate-400 hover:text-slate-200 hover:bg-slate-900'
              }`}
            >
              Focus Old (70/30)
            </button>

            <button
              onClick={() => setSplitRatio('new-only')}
              className={`px-3 py-1 rounded-lg text-xs font-semibold transition-all shrink-0 ${
                splitRatio === 'new-only'
                  ? 'bg-emerald-600 text-white shadow-sm'
                  : 'text-slate-400 hover:text-slate-200 hover:bg-slate-900'
              }`}
            >
              New HH Only
            </button>

            <button
              onClick={() => setSplitRatio('old-only')}
              className={`px-3 py-1 rounded-lg text-xs font-semibold transition-all shrink-0 ${
                splitRatio === 'old-only'
                  ? 'bg-amber-600 text-white shadow-sm'
                  : 'text-slate-400 hover:text-slate-200 hover:bg-slate-900'
              }`}
            >
              Legacy Only
            </button>
          </div>

          {/* Right Tools: Viewport Presets & Refresh */}
          <div className="flex items-center gap-3 self-end lg:self-auto">
            
            {/* Viewport Presets */}
            <div className="flex items-center gap-1 bg-slate-950 p-1 rounded-xl border border-slate-800">
              <button
                onClick={() => setDevicePreset('responsive')}
                className={`p-1.5 rounded-lg text-xs transition-colors ${
                  devicePreset === 'responsive' ? 'bg-indigo-600 text-white' : 'text-slate-400 hover:text-white'
                }`}
                title="Fluid Full Width"
              >
                <Maximize2 className="w-3.5 h-3.5" />
              </button>
              <button
                onClick={() => setDevicePreset('desktop')}
                className={`p-1.5 rounded-lg text-xs transition-colors ${
                  devicePreset === 'desktop' ? 'bg-indigo-600 text-white' : 'text-slate-400 hover:text-white'
                }`}
                title="Desktop (1280px)"
              >
                <Monitor className="w-3.5 h-3.5" />
              </button>
              <button
                onClick={() => setDevicePreset('tablet')}
                className={`p-1.5 rounded-lg text-xs transition-colors ${
                  devicePreset === 'tablet' ? 'bg-indigo-600 text-white' : 'text-slate-400 hover:text-white'
                }`}
                title="Tablet (768px)"
              >
                <Tablet className="w-3.5 h-3.5" />
              </button>
              <button
                onClick={() => setDevicePreset('mobile')}
                className={`p-1.5 rounded-lg text-xs transition-colors ${
                  devicePreset === 'mobile' ? 'bg-indigo-600 text-white' : 'text-slate-400 hover:text-white'
                }`}
                title="Mobile (375px)"
              >
                <Smartphone className="w-3.5 h-3.5" />
              </button>
            </div>

            {/* Zoom Controls */}
            <div className="hidden sm:flex items-center gap-1 bg-slate-950 px-2 py-1 rounded-xl border border-slate-800 text-xs text-slate-300">
              <Sliders className="w-3 h-3 text-slate-400" />
              <select
                value={zoomLevel}
                onChange={(e) => setZoomLevel(Number(e.target.value))}
                className="bg-transparent text-xs text-slate-200 outline-none cursor-pointer"
              >
                <option value={100} className="bg-slate-900">100% Zoom</option>
                <option value={90} className="bg-slate-900">90% Zoom</option>
                <option value={80} className="bg-slate-900">80% Zoom</option>
                <option value={75} className="bg-slate-900">75% Zoom</option>
              </select>
            </div>

            {/* Global Reload */}
            <button
              onClick={handleReloadBoth}
              className="p-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 transition-colors flex items-center gap-1.5 text-xs font-semibold"
              title="Reload both frames"
            >
              <RotateCw className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Refresh Both</span>
            </button>
          </div>

        </div>

        {/* Helpful Info Notice Banner */}
        <div className="bg-indigo-950/40 border border-indigo-500/20 rounded-xl p-3 text-xs text-indigo-200 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <Sparkles className="w-4 h-4 text-indigo-400 shrink-0" />
            <span>
              <strong>Side-by-Side Tester Tip:</strong> Interact with both applications simultaneously to evaluate visual responsiveness, navigation changes, and HH workflow enhancements.
            </span>
          </div>
          <div className="flex items-center gap-2 text-slate-400 shrink-0">
            <AlertCircle className="w-3.5 h-3.5 text-amber-400" />
            <span className="text-[11px]">If frame loading is restricted by browser security policies, use direct links above each frame.</span>
          </div>
        </div>
      </div>

      {/* Dual Embedded Preview Container */}
      <div className={`flex flex-col lg:flex-row gap-6 transition-all duration-300 ${getDeviceWidthClass()}`}>
        
        {/* LEFT FRAME: OLD VERSION */}
        <div className={`flex flex-col rounded-2xl bg-slate-900 border border-amber-500/30 overflow-hidden shadow-2xl transition-all ${oldWidth}`}>
          
          {/* Header Bar */}
          <div className="bg-slate-950 px-4 py-3 border-b border-slate-800 flex items-center justify-between gap-2 text-xs">
            <div className="flex items-center gap-2 min-w-0">
              <span className="w-2.5 h-2.5 rounded-full bg-amber-400 shrink-0" />
              <div className="min-w-0">
                <span className="font-bold text-amber-300 truncate block">
                  {OLD_APP.title}
                </span>
                <span className="text-[10px] text-slate-400 font-mono truncate block">
                  {OLD_APP.versionTag}
                </span>
              </div>
            </div>

            <div className="flex items-center gap-1.5 shrink-0">
              <button
                onClick={() => handleCopyUrl(OLD_APP.url)}
                className="p-1.5 rounded-lg bg-slate-900 hover:bg-slate-800 text-slate-400 hover:text-white transition-colors"
                title="Copy URL"
              >
                {copiedUrl === OLD_APP.url ? (
                  <Check className="w-3.5 h-3.5 text-emerald-400" />
                ) : (
                  <Copy className="w-3.5 h-3.5" />
                )}
              </button>

              <button
                onClick={handleReloadOld}
                className="p-1.5 rounded-lg bg-slate-900 hover:bg-slate-800 text-slate-400 hover:text-white transition-colors"
                title="Reload Left Frame"
              >
                <RotateCw className="w-3.5 h-3.5" />
              </button>

              <a
                href={OLD_APP.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-amber-500/10 hover:bg-amber-500/20 text-amber-300 font-semibold text-[11px] border border-amber-500/30 transition-colors"
                title="Open in new tab"
              >
                <span>New Tab</span>
                <ExternalLink className="w-3 h-3" />
              </a>
            </div>
          </div>

          {/* Iframe Frame Body */}
          <div className="relative bg-slate-950 min-h-[600px] h-[700px] w-full overflow-hidden">
            <div 
              className="w-full h-full origin-top-left transition-transform duration-200"
              style={{
                transform: zoomLevel !== 100 ? `scale(${zoomLevel / 100})` : 'none',
                width: zoomLevel !== 100 ? `${100 * (100 / zoomLevel)}%` : '100%',
                height: zoomLevel !== 100 ? `${100 * (100 / zoomLevel)}%` : '100%'
              }}
            >
              <iframe
                key={`old-frame-${oldFrameKey}`}
                src={OLD_APP.url}
                title="APM Old Version"
                className="w-full h-full border-0"
                allow="geolocation; microphone; camera; midi; vr; accelerator; gyroscope; payment; ambient-light-sensor; encrypted-media"
                sandbox="allow-forms allow-modals allow-popups allow-popups-to-escape-sandbox allow-same-origin allow-scripts"
              />
            </div>
          </div>

          {/* Frame Footer Bar */}
          <div className="bg-slate-950 px-4 py-2 border-t border-slate-800/80 text-[11px] text-slate-400 flex items-center justify-between">
            <span className="font-mono truncate">{OLD_APP.url}</span>
            <span className="px-2 py-0.5 rounded bg-amber-500/10 text-amber-400 font-medium shrink-0">
              Legacy Baseline
            </span>
          </div>

        </div>


        {/* RIGHT FRAME: NEW IMPROVED HH VERSION */}
        <div className={`flex flex-col rounded-2xl bg-slate-900 border-2 border-emerald-500/40 overflow-hidden shadow-2xl shadow-emerald-500/10 transition-all ${newWidth}`}>
          
          {/* Header Bar */}
          <div className="bg-slate-950 px-4 py-3 border-b border-slate-800 flex items-center justify-between gap-2 text-xs">
            <div className="flex items-center gap-2 min-w-0">
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 shrink-0 animate-pulse" />
              <div className="min-w-0">
                <span className="font-bold text-emerald-300 truncate flex items-center gap-1.5">
                  {NEW_APP.title}
                  <Sparkles className="w-3.5 h-3.5 text-emerald-400" />
                </span>
                <span className="text-[10px] text-slate-400 font-mono truncate block">
                  {NEW_APP.versionTag}
                </span>
              </div>
            </div>

            <div className="flex items-center gap-1.5 shrink-0">
              <button
                onClick={() => handleCopyUrl(NEW_APP.url)}
                className="p-1.5 rounded-lg bg-slate-900 hover:bg-slate-800 text-slate-400 hover:text-white transition-colors"
                title="Copy URL"
              >
                {copiedUrl === NEW_APP.url ? (
                  <Check className="w-3.5 h-3.5 text-emerald-400" />
                ) : (
                  <Copy className="w-3.5 h-3.5" />
                )}
              </button>

              <button
                onClick={handleReloadNew}
                className="p-1.5 rounded-lg bg-slate-900 hover:bg-slate-800 text-slate-400 hover:text-white transition-colors"
                title="Reload Right Frame"
              >
                <RotateCw className="w-3.5 h-3.5" />
              </button>

              <a
                href={NEW_APP.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-[11px] shadow-sm transition-colors"
                title="Open in new tab"
              >
                <span>New Tab</span>
                <ExternalLink className="w-3 h-3" />
              </a>
            </div>
          </div>

          {/* Iframe Frame Body */}
          <div className="relative bg-slate-950 min-h-[600px] h-[700px] w-full overflow-hidden">
            <div 
              className="w-full h-full origin-top-left transition-transform duration-200"
              style={{
                transform: zoomLevel !== 100 ? `scale(${zoomLevel / 100})` : 'none',
                width: zoomLevel !== 100 ? `${100 * (100 / zoomLevel)}%` : '100%',
                height: zoomLevel !== 100 ? `${100 * (100 / zoomLevel)}%` : '100%'
              }}
            >
              <iframe
                key={`new-frame-${newFrameKey}`}
                src={NEW_APP.url}
                title="APM Improved HH Version"
                className="w-full h-full border-0"
                allow="geolocation; microphone; camera; midi; vr; accelerator; gyroscope; payment; ambient-light-sensor; encrypted-media"
                sandbox="allow-forms allow-modals allow-popups allow-popups-to-escape-sandbox allow-same-origin allow-scripts"
              />
            </div>
          </div>

          {/* Frame Footer Bar */}
          <div className="bg-slate-950 px-4 py-2 border-t border-slate-800/80 text-[11px] text-slate-400 flex items-center justify-between">
            <span className="font-mono truncate">{NEW_APP.url}</span>
            <span className="px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-300 font-bold shrink-0">
              HH Improved
            </span>
          </div>

        </div>

      </div>
    </div>
  );
};
