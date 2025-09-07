import React, { useState } from 'react';
import { Search, Plus, Eye } from 'lucide-react';
import AssetRow from './AssetRow';
import { Asset } from '../types';

interface WatchlistViewProps {
  watchlist: string[];
  allAssets: Asset[];
  onAddToWatchlist: (assetId: string) => void;
  onRemoveFromWatchlist: (assetId: string) => void;
  onAssetClick: (asset: Asset) => void;
}

const WatchlistView: React.FC<WatchlistViewProps> = ({
  watchlist,
  allAssets,
  onAddToWatchlist,
  onRemoveFromWatchlist,
  onAssetClick
}) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [showAddAssets, setShowAddAssets] = useState(false);

  const watchlistAssets = allAssets.filter(asset => watchlist.includes(asset.assetId));
  
  const filteredAssets = allAssets.filter(asset => 
    !watchlist.includes(asset.assetId) &&
    (asset.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
     asset.symbol.toLowerCase().includes(searchTerm.toLowerCase()))
  );

  const handleAddToWatchlist = (assetId: string) => {
    onAddToWatchlist(assetId);
    setSearchTerm('');
  };

  if (!showAddAssets && watchlistAssets.length === 0) {
    return (
      <div className="text-center py-12 animate-fade-in">
        <Eye size={48} className="mx-auto text-text-secondary mb-4" />
        <h3 className="text-lg font-medium text-text-primary mb-2">Your Watchlist is Empty</h3>
        <p className="text-text-secondary mb-4">Add tokens to track their performance</p>
        <button
          onClick={() => setShowAddAssets(true)}
          className="btn-primary"
        >
          <Plus size={16} className="inline mr-2" />
          Add Assets
        </button>
      </div>
    );
  }

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Header */}
      <div className="flex items-center justify-between">
        <h2 className="text-lg font-bold text-text-primary">Watchlist</h2>
        <button
          onClick={() => setShowAddAssets(!showAddAssets)}
          className="btn-primary"
        >
          <Plus size={16} className="mr-2" />
          {showAddAssets ? 'Done' : 'Add'}
        </button>
      </div>

      {/* Add Assets Section */}
      {showAddAssets && (
        <div className="card">
          <div className="relative mb-4">
            <Search size={20} className="absolute left-3 top-3 text-text-secondary" />
            <input
              type="text"
              placeholder="Search assets..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-accent focus:border-transparent"
            />
          </div>
          
          <div className="space-y-3 max-h-60 overflow-y-auto">
            {filteredAssets.slice(0, 10).map((asset) => (
              <AssetRow
                key={asset.assetId}
                asset={asset}
                variant="watchlist"
                showAddToWatchlist
                onAddToWatchlist={handleAddToWatchlist}
                onAssetClick={onAssetClick}
              />
            ))}
          </div>
        </div>
      )}

      {/* Watchlist Assets */}
      {watchlistAssets.length > 0 && (
        <div className="space-y-3">
          {watchlistAssets.map((asset) => (
            <div key={asset.assetId} className="relative">
              <AssetRow
                asset={asset}
                variant="watchlist"
                onAssetClick={onAssetClick}
              />
              <button
                onClick={() => onRemoveFromWatchlist(asset.assetId)}
                className="absolute top-2 right-2 text-xs text-danger hover:bg-red-50 px-2 py-1 rounded"
              >
                Remove
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default WatchlistView;