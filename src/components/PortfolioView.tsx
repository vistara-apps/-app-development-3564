import React from 'react';
import { TrendingUp, DollarSign, Percent } from 'lucide-react';
import AssetRow from './AssetRow';
import { PortfolioEntry, Asset } from '../types';

interface PortfolioViewProps {
  portfolio: PortfolioEntry[];
  assets: Asset[];
  onAssetClick: (asset: Asset) => void;
}

const PortfolioView: React.FC<PortfolioViewProps> = ({
  portfolio,
  assets,
  onAssetClick
}) => {
  const getAssetById = (assetId: string) => {
    return assets.find(asset => asset.assetId === assetId);
  };

  const totalValue = portfolio.reduce((sum, entry) => sum + entry.currentValue, 0);
  const totalProfitLoss = portfolio.reduce((sum, entry) => sum + entry.profitLoss, 0);
  const totalInvested = totalValue - totalProfitLoss;
  const totalProfitLossPercentage = totalInvested > 0 ? (totalProfitLoss / totalInvested) * 100 : 0;

  const formatPrice = (price: number) => {
    return `$${price.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
  };

  if (portfolio.length === 0) {
    return (
      <div className="text-center py-12">
        <TrendingUp size={48} className="mx-auto text-text-secondary mb-4" />
        <h3 className="text-lg font-medium text-text-primary mb-2">No Portfolio Data</h3>
        <p className="text-text-secondary mb-4">Connect your wallet to see your holdings</p>
      </div>
    );
  }

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Portfolio Summary */}
      <div className="card">
        <h2 className="text-lg font-bold text-text-primary mb-4">Portfolio Overview</h2>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div className="text-center sm:text-left">
            <div className="flex items-center justify-center sm:justify-start space-x-2 mb-1">
              <DollarSign size={16} className="text-accent" />
              <span className="text-sm text-text-secondary">Total Value</span>
            </div>
            <div className="text-2xl font-bold text-text-primary">
              {formatPrice(totalValue)}
            </div>
          </div>
          
          <div className="text-center sm:text-left">
            <div className="flex items-center justify-center sm:justify-start space-x-2 mb-1">
              <TrendingUp size={16} className={totalProfitLoss >= 0 ? 'text-success' : 'text-danger'} />
              <span className="text-sm text-text-secondary">P&L</span>
            </div>
            <div className={`text-2xl font-bold ${totalProfitLoss >= 0 ? 'text-success' : 'text-danger'}`}>
              {totalProfitLoss >= 0 ? '+' : ''}{formatPrice(totalProfitLoss)}
            </div>
          </div>
          
          <div className="text-center sm:text-left">
            <div className="flex items-center justify-center sm:justify-start space-x-2 mb-1">
              <Percent size={16} className={totalProfitLossPercentage >= 0 ? 'text-success' : 'text-danger'} />
              <span className="text-sm text-text-secondary">Return</span>
            </div>
            <div className={`text-2xl font-bold ${totalProfitLossPercentage >= 0 ? 'text-success' : 'text-danger'}`}>
              {totalProfitLossPercentage >= 0 ? '+' : ''}{totalProfitLossPercentage.toFixed(2)}%
            </div>
          </div>
        </div>
      </div>

      {/* Holdings */}
      <div>
        <h2 className="text-lg font-bold text-text-primary mb-4">Your Holdings</h2>
        <div className="space-y-3">
          {portfolio.map((entry) => {
            const asset = getAssetById(entry.assetId);
            if (!asset) return null;

            return (
              <AssetRow
                key={entry.assetId}
                asset={asset}
                portfolioEntry={entry}
                variant="performance"
                onAssetClick={onAssetClick}
              />
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default PortfolioView;