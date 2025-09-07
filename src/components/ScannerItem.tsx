import React from 'react';
import { TrendingUp, MessageSquare, Zap } from 'lucide-react';
import { TrendScan } from '../types';

interface ScannerItemProps {
  trend: TrendScan;
  onTrendClick?: (trend: TrendScan) => void;
}

const ScannerItem: React.FC<ScannerItemProps> = ({ trend, onTrendClick }) => {
  const getTrendIcon = () => {
    switch (trend.trendType) {
      case 'volume_spike':
        return <TrendingUp className="text-accent" size={20} />;
      case 'social_mentions':
        return <MessageSquare className="text-purple-500" size={20} />;
      case 'price_momentum':
        return <Zap className="text-yellow-500" size={20} />;
      default:
        return <TrendingUp className="text-accent" size={20} />;
    }
  };

  const getTrendLabel = () => {
    switch (trend.trendType) {
      case 'volume_spike':
        return 'Volume Spike';
      case 'social_mentions':
        return 'Social Buzz';
      case 'price_momentum':
        return 'Price Momentum';
      default:
        return 'Trending';
    }
  };

  const getScoreColor = () => {
    if (trend.score >= 90) return 'text-green-600 bg-green-100';
    if (trend.score >= 70) return 'text-yellow-600 bg-yellow-100';
    return 'text-orange-600 bg-orange-100';
  };

  const formatTimestamp = (timestamp: number) => {
    const diff = Date.now() - timestamp;
    const hours = Math.floor(diff / 3600000);
    const minutes = Math.floor((diff % 3600000) / 60000);
    
    if (hours > 0) return `${hours}h ago`;
    return `${minutes}m ago`;
  };

  return (
    <div 
      className="card hover:shadow-lg transition-all duration-150 cursor-pointer animate-slide-up"
      onClick={() => onTrendClick?.(trend)}
    >
      <div className="flex items-start justify-between">
        <div className="flex items-start space-x-3">
          {getTrendIcon()}
          <div className="flex-1">
            <div className="flex items-center space-x-2 mb-1">
              <span className="font-bold text-lg text-text-primary">
                ${trend.tokenSymbol}
              </span>
              <span className="text-xs px-2 py-1 rounded-full bg-accent bg-opacity-10 text-accent">
                {getTrendLabel()}
              </span>
            </div>
            <p className="text-sm text-text-secondary mb-2">
              {trend.reason}
            </p>
            <p className="text-xs text-text-secondary">
              {formatTimestamp(trend.timestamp)}
            </p>
          </div>
        </div>

        <div className="text-right">
          <div className={`text-xs px-2 py-1 rounded-full font-medium ${getScoreColor()}`}>
            Score: {trend.score}
          </div>
          <div className="text-lg font-bold text-success mt-1">
            +{trend.changePercentage.toFixed(1)}%
          </div>
        </div>
      </div>
    </div>
  );
};

export default ScannerItem;