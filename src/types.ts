export type ViewMode = 'overview' | 'side-by-side' | 'feature-matrix' | 'changelog';

export interface AppVersionInfo {
  id: 'old' | 'new';
  title: string;
  versionTag: string;
  url: string;
  badgeText: string;
  badgeColor: 'amber' | 'emerald';
  description: string;
  highlights: string[];
  releaseDate: string;
  architecture: string;
  targetAudience: string;
  status: 'Deprecated / Legacy' | 'Active Production Improvement';
}

export interface FeatureItem {
  id: string;
  category: 'User Interface' | 'Performance & Core' | 'Analytics & Monitoring' | 'HH Specific Enhancements' | 'Data Export & Integrations' | 'Usability & Accessibility';
  name: string;
  description: string;
  oldSupport: 'Full' | 'Partial' | 'None' | 'Legacy';
  oldDetails: string;
  newSupport: 'Full' | 'Partial' | 'Enhanced' | 'None';
  newDetails: string;
  improvementScope: string; // e.g., "50% Faster", "New Component", "Refactored UI"
  impact: 'High' | 'Medium' | 'Low';
}

export type DevicePreset = 'desktop' | 'tablet' | 'mobile' | 'responsive';

export interface UserFeedback {
  id: string;
  timestamp: string;
  category: string;
  preferredVersion: 'old' | 'new' | 'neutral';
  comment: string;
  rating: number;
}
