import React from 'react';
import { TrendingUp, Sparkles } from 'lucide-react';
import ScannerItem from './ScannerItem';
import { TrendScan } from '../types';

interface TrendsViewProps {
  trends: TrendScan[];
  onTrendClick: (trend: TrendScan) => void;
}

const TrendsView: React.FC<TrendsViewProps> = ({ trends, onTrendClick }) => {
  if (trends.length === 0) {
    return (
      <div className="text-center py-12 animate-fade-in">
        <Sparkles size={48} className="mx-auto text-text-secondary mb-4" />
        <h3 className="text-lg font-medium text-text-primary mb-2">No Trends Detected</h3>
        <p className="text-text-secondary">Our scanner is looking for emerging opportunities</p>
      </div>
    );
  }

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Header */}
      <div className="flex items-center space-x-2">
        <TrendingUp className="text-accent" size={24} />
        <h2 className="text-lg font-bold text-text-primary">Emerging Trends</h2>
      </div>

      {/* Trend Scanner Description */}
      <div className="card bg-gradient-to-r from-accent/10 to-purple-500/10 border border-accent/20">
        <div className="flex items-start space-x-3">
          <Sparkles className="text-accent mt-1" size={20} />
          <div>
            <h3 className="font-medium text-text-primary mb-1">AI-Powered Trend Scanner</h3>
            <p className="text-sm text-text-secondary">
              Automatically scans for tokens with unusual volume spikes, social media mentions, 
              and price momentum on the Base network.
            </p>
          </div>
        </div>
      </div>

      {/* Trends List */}
      <div className="space-y-3">
        {trends.map((trend, index) => (
          <div key={trend.scanId} style={{ animationDelay: `${index * 100}ms` }}>
            <ScannerItem trend={trend} onTrendClick={onTrendClick} />
          </div>
        ))}
      </div>

      {/* Disclaimer */}
      <div className="text-xs text-text-secondary text-center p-4 bg-gray-50 rounded-md">
        <p>⚠️ Trends are for informational purposes only. Always do your own research before investing.</p>
      </div>
    </div>
  );
};

export default TrendsView;