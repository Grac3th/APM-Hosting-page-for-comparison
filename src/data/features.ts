import { AppVersionInfo, FeatureItem } from '../types';

export const OLD_APP: AppVersionInfo = {
  id: 'old',
  title: 'APM Legacy Edition',
  versionTag: 'v1.2.0 (Legacy)',
  url: 'https://apm-ekp6.vercel.app/',
  badgeText: 'Stable / Legacy',
  badgeColor: 'amber',
  description: 'Original APM web application build hosted on Vercel. Contains baseline features, standard dashboard layouts, and initial metrics reporting.',
  highlights: [
    'Original core APM metrics and dashboard views',
    'Standard table and summary visualization layouts',
    'Baseline performance tracking features',
    'Legacy navigational structure'
  ],
  releaseDate: '2024 / Earlier Build',
  architecture: 'Vercel Deployment / Baseline SPA',
  targetAudience: 'Legacy Users & Reference Baseline',
  status: 'Deprecated / Legacy'
};

export const NEW_APP: AppVersionInfo = {
  id: 'new',
  title: 'APM HH Improvement Edition',
  versionTag: 'v2.5.0 (HH Improved)',
  url: 'https://apm-hh-improvement.vercel.app/',
  badgeText: 'New & Improved',
  badgeColor: 'emerald',
  description: 'Updated and optimized APM web application build featuring improved HH workflows, upgraded UI layout, faster render times, and enhanced interactive controls.',
  highlights: [
    'HH Specific Workflow Improvements & UI polish',
    'Optimized load time & responsive data grid views',
    'Modern dark/light high-contrast visual ergonomics',
    'Enhanced interactive filtering and multi-metric comparison'
  ],
  releaseDate: '2026 Latest Release',
  architecture: 'Vercel Modern Stack / Enhanced Components',
  targetAudience: 'All Active Users & Performance Teams',
  status: 'Active Production Improvement'
};

export const FEATURE_COMPARISON: FeatureItem[] = [
  {
    id: 'ui-layout',
    category: 'User Interface',
    name: 'Dashboard Ergonomics & Grid System',
    description: 'Structure and layout flexibility of the main monitoring dashboard.',
    oldSupport: 'Partial',
    oldDetails: 'Fixed rigid grid layout with limited card resizing and standard contrast themes.',
    newSupport: 'Enhanced',
    newDetails: 'Fluid responsive bento grid with customizable panels, higher contrast hierarchy, and smooth layout motion.',
    improvementScope: 'Redesigned Layout & Spacing',
    impact: 'High'
  },
  {
    id: 'hh-workflows',
    category: 'HH Specific Enhancements',
    name: 'HH Custom Action Workflows',
    description: 'Tailored actions, shortcuts, and operational flows designed for HH team requirements.',
    oldSupport: 'None',
    oldDetails: 'Generic operational actions requiring manual multi-step sequences.',
    newSupport: 'Full',
    newDetails: 'Dedicated HH quick-action panel, batch operations, automated trigger presets, and streamlined routing.',
    improvementScope: 'New HH Core Capabilities',
    impact: 'High'
  },
  {
    id: 'load-speed',
    category: 'Performance & Core',
    name: 'Initial Bundle & Data Hydration',
    description: 'Load performance, client rendering speed, and DOM updates under load.',
    oldSupport: 'Full',
    oldDetails: 'Standard bundle size with full synchronous data hydration on initial mount.',
    newSupport: 'Enhanced',
    newDetails: 'Lazy loaded sub-modules, virtualized lists, optimized asset delivery, ~45% faster time-to-interactive.',
    improvementScope: '~45% Faster Load Speed',
    impact: 'High'
  },
  {
    id: 'analytics-charts',
    category: 'Analytics & Monitoring',
    name: 'Interactive Chart Zooming & Time Range Selector',
    description: 'Granular time range inspection and real-time chart interactions.',
    oldSupport: 'Partial',
    oldDetails: 'Static presets (1h, 24h, 7d) with basic tooltip popups.',
    newSupport: 'Full',
    newDetails: 'Pan-and-zoom interactive charting, custom timestamp range brush, multi-metric overlay toggle.',
    improvementScope: 'Enhanced Data Interactivity',
    impact: 'Medium'
  },
  {
    id: 'dark-mode',
    category: 'User Interface',
    name: 'Theme Customization & Visual Modes',
    description: 'Visual adaptivity for high-brightness or low-light monitoring environments.',
    oldSupport: 'Partial',
    oldDetails: 'Basic toggle with default high-saturation colors.',
    newSupport: 'Enhanced',
    newDetails: 'Refined dark/light palette tuned for eye fatigue reduction with customizable accent tokens.',
    improvementScope: 'Upgraded Color Ergonomics',
    impact: 'Medium'
  },
  {
    id: 'mobile-view',
    category: 'Usability & Accessibility',
    name: 'Mobile & Tablet Responsiveness',
    description: 'Full usability across smaller viewports and touch surfaces.',
    oldSupport: 'Partial',
    oldDetails: 'Horizontal overflow scrolling required for primary tables on screens < 768px.',
    newSupport: 'Full',
    newDetails: 'Adaptive card list transform for mobile, collapsible drawers, touch-friendly 48px hit areas.',
    improvementScope: 'Mobile First Optimization',
    impact: 'High'
  },
  {
    id: 'data-export',
    category: 'Data Export & Integrations',
    name: 'Export & Report Generation',
    description: 'Ability to export active views, metrics, and incident reports.',
    oldSupport: 'Partial',
    oldDetails: 'Basic CSV raw data download.',
    newSupport: 'Full',
    newDetails: 'Multi-format export (JSON, CSV, PDF summary card) with filtered view context state included.',
    improvementScope: 'Expanded Export Formats',
    impact: 'Medium'
  },
  {
    id: 'error-handling',
    category: 'Performance & Core',
    name: 'Error Boundaries & Offline Resilience',
    description: 'Graceful degraded state handling during network dropouts or API timeouts.',
    oldSupport: 'Partial',
    oldDetails: 'Standard browser alert/error fallback page on failure.',
    newSupport: 'Enhanced',
    newDetails: 'Inline component-level error retry banners with cached offline state retention.',
    improvementScope: 'Improved Error Recovery',
    impact: 'High'
  }
];

export const CHANGELOG_ITEMS = [
  {
    version: 'v2.5.0 (HH Improvement)',
    date: '2026 Latest',
    type: 'Major Improvement',
    changes: [
      'Introduced dedicated HH improvement workflow suite for rapid operational response',
      'Optimized CSS and JavaScript asset bundle footprint for faster initial page load',
      'Upgraded table visualization with column sorting, quick search, and inline details',
      'Added side-by-side comparison support and deep linking'
    ]
  },
  {
    version: 'v1.2.0 (Legacy Baseline)',
    date: '2024 Initial',
    type: 'Baseline Release',
    changes: [
      'Initial release of the APM monitoring web application',
      'Basic dashboard grid with core metrics counters',
      'Standard Vercel hosting deployment'
    ]
  }
];
