import React from 'react';
import { TrendingUp, TrendingDown } from 'lucide-react';
import { Asset, PortfolioEntry } from '../types';

interface AssetRowProps {
  asset: Asset;
  portfolioEntry?: PortfolioEntry;
  variant?: 'default' | 'watchlist' | 'performance';
  onAssetClick?: (asset: Asset) => void;
  showAddToWatchlist?: boolean;
  onAddToWatchlist?: (assetId: string) => void;
}

const AssetRow: React.FC<AssetRowProps> = ({
  asset,
  portfolioEntry,
  variant = 'default',
  onAssetClick,
  showAddToWatchlist,
  onAddToWatchlist
}) => {
  const formatPrice = (price: number) => {
    if (price < 1) return `$${price.toFixed(4)}`;
    return `$${price.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
  };

  const formatMarketCap = (marketCap: number) => {
    if (marketCap >= 1e12) return `$${(marketCap / 1e12).toFixed(1)}T`;
    if (marketCap >= 1e9) return `$${(marketCap / 1e9).toFixed(1)}B`;
    if (marketCap >= 1e6) return `$${(marketCap / 1e6).toFixed(1)}M`;
    return `$${marketCap.toLocaleString()}`;
  };

  const isPositive = asset.priceChange24h > 0;

  return (
    <div 
      className="card hover:shadow-lg transition-all duration-150 cursor-pointer animate-fade-in"
      onClick={() => onAssetClick?.(asset)}
    >
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-3">
          {asset.image && (
            <img 
              src={asset.image} 
              alt={asset.name}
              className="w-10 h-10 rounded-full"
              onError={(e) => {
                (e.target as HTMLImageElement).src = 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNDAiIGhlaWdodD0iNDAiIHZpZXdCb3g9IjAgMCA0MCA0MCIgZmlsbD0ibm9uZSIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj4KPGNpcmNsZSBjeD0iMjAiIGN5PSIyMCIgcj0iMjAiIGZpbGw9IiNGM0Y0RjYiLz4KPHN2ZyB3aWR0aD0iMjAiIGhlaWdodD0iMjAiIHZpZXdCb3g9IjAgMCAyMCAyMCIgZmlsbD0ibm9uZSIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj4KPHBhdGggZD0iTTEwIDJDNS41ODMzIDIgMiA1LjU4MzMgMiAxMEMyIDE0LjQxNjcgNS41ODMzIDE4IDEwIDE4QzE0LjQxNjcgMTggMTggMTQuNDE2NyAxOCAxMEMxOCA1LjU4MzMgMTQuNDE2NyAyIDEwIDJaTTEwIDRDMTMuMzEzMyA0IDE2IDYuNjg2NyAxNiAxMEMxNiAxMy4zMTMzIDEzLjMxMzMgMTYgMTAgMTZDNi42ODY3IDE2IDQgMTMuMzEzMyA0IDEwQzQgNi42ODY3IDYuNjg2NyA0IDEwIDRaIiBmaWxsPSIjNkI3Mjg2Ii8+Cjwvc3ZnPgo8L3N2Zz4K';
              }}
            />
          )}
          <div>
            <div className="flex items-center space-x-2">
              <span className="font-medium text-text-primary">{asset.symbol}</span>
              {variant === 'performance' && portfolioEntry && (
                <span className="text-xs text-text-secondary">
                  {portfolioEntry.quantity.toFixed(4)}
                </span>
              )}
            </div>
            <p className="text-sm text-text-secondary">{asset.name}</p>
            {variant === 'default' && asset.marketCap && (
              <p className="text-xs text-text-secondary">
                MCap: {formatMarketCap(asset.marketCap)}
              </p>
            )}
          </div>
        </div>

        <div className="text-right">
          <div className="font-medium text-text-primary">
            {formatPrice(asset.currentPrice)}
          </div>
          <div className={`flex items-center text-sm ${
            isPositive ? 'text-success' : 'text-danger'
          }`}>
            {isPositive ? <TrendingUp size={14} /> : <TrendingDown size={14} />}
            <span className="ml-1">
              {isPositive ? '+' : ''}{asset.priceChange24h.toFixed(2)}%
            </span>
          </div>
          
          {variant === 'performance' && portfolioEntry && (
            <div className="mt-1">
              <div className="text-sm font-medium">
                {formatPrice(portfolioEntry.currentValue)}
              </div>
              <div className={`text-xs ${
                portfolioEntry.profitLoss >= 0 ? 'text-success' : 'text-danger'
              }`}>
                {portfolioEntry.profitLoss >= 0 ? '+' : ''}
                {formatPrice(portfolioEntry.profitLoss)} 
                ({portfolioEntry.profitLossPercentage.toFixed(2)}%)
              </div>
            </div>
          )}
        </div>
      </div>

      {showAddToWatchlist && (
        <button
          onClick={(e) => {
            e.stopPropagation();
            onAddToWatchlist?.(asset.assetId);
          }}
          className="mt-3 w-full btn-secondary text-sm"
        >
          Add to Watchlist
        </button>
      )}
    </div>
  );
};

export default AssetRow;