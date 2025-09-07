import React, { useState } from 'react';
import { ConnectButton } from '@rainbow-me/rainbowkit';
import { useAccount } from 'wagmi';
import AppShell from './components/AppShell';
import PortfolioView from './components/PortfolioView';
import WatchlistView from './components/WatchlistView';
import TrendsView from './components/TrendsView';
import AlertsView from './components/AlertsView';
import { TabType, Asset, Alert, TrendScan } from './types';
import { mockAssets, mockPortfolio, mockTrends, mockAlerts } from './data/mockData';

function App() {
  const { isConnected } = useAccount();
  const [activeTab, setActiveTab] = useState<TabType>('portfolio');
  const [watchlist, setWatchlist] = useState<string[]>(['bitcoin', 'ethereum']);
  const [alerts, setAlerts] = useState<Alert[]>(mockAlerts);
  const [showWalletModal, setShowWalletModal] = useState(false);

  const handleWalletConnect = () => {
    setShowWalletModal(true);
  };

  const handleTabChange = (tab: TabType) => {
    setActiveTab(tab);
  };

  const handleAssetClick = (asset: Asset) => {
    console.log('Asset clicked:', asset);
    // Could open asset detail modal or navigate to asset page
  };

  const handleAddToWatchlist = (assetId: string) => {
    if (!watchlist.includes(assetId)) {
      setWatchlist([...watchlist, assetId]);
    }
  };

  const handleRemoveFromWatchlist = (assetId: string) => {
    setWatchlist(watchlist.filter(id => id !== assetId));
  };

  const handleCreateAlert = (assetId: string, type: Alert['type'], value: number) => {
    const newAlert: Alert = {
      alertId: `alert-${Date.now()}`,
      userId: 'user1',
      assetId,
      type,
      value,
      status: 'active',
      createdAt: Date.now(),
    };
    setAlerts([...alerts, newAlert]);
  };

  const handleDismissAlert = (alertId: string) => {
    setAlerts(alerts.filter(alert => alert.alertId !== alertId));
  };

  const handleToggleAlertStatus = (alertId: string) => {
    setAlerts(alerts.map(alert => 
      alert.alertId === alertId 
        ? { ...alert, status: alert.status === 'active' ? 'disabled' : 'active' }
        : alert
    ));
  };

  const handleTrendClick = (trend: TrendScan) => {
    console.log('Trend clicked:', trend);
    // Could show trend details or navigate to token page
  };

  const renderActiveTab = () => {
    switch (activeTab) {
      case 'portfolio':
        return (
          <PortfolioView
            portfolio={mockPortfolio}
            assets={mockAssets}
            onAssetClick={handleAssetClick}
          />
        );
      case 'watchlist':
        return (
          <WatchlistView
            watchlist={watchlist}
            allAssets={mockAssets}
            onAddToWatchlist={handleAddToWatchlist}
            onRemoveFromWatchlist={handleRemoveFromWatchlist}
            onAssetClick={handleAssetClick}
          />
        );
      case 'trends':
        return (
          <TrendsView
            trends={mockTrends}
            onTrendClick={handleTrendClick}
          />
        );
      case 'alerts':
        return (
          <AlertsView
            alerts={alerts}
            assets={mockAssets}
            onCreateAlert={handleCreateAlert}
            onDismissAlert={handleDismissAlert}
            onToggleAlertStatus={handleToggleAlertStatus}
          />
        );
      default:
        return <div>Invalid tab</div>;
    }
  };

  return (
    <AppShell
      activeTab={activeTab}
      onTabChange={handleTabChange}
      onWalletConnect={handleWalletConnect}
      isWalletConnected={isConnected}
    >
      {/* Wallet Modal */}
      {showWalletModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-surface rounded-lg p-6 w-full max-w-sm">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-bold text-text-primary">Connect Wallet</h3>
              <button
                onClick={() => setShowWalletModal(false)}
                className="text-text-secondary hover:text-text-primary"
              >
                ✕
              </button>
            </div>
            <div className="flex justify-center">
              <ConnectButton />
            </div>
            <p className="text-xs text-text-secondary text-center mt-4">
              Connect your Base wallet to access portfolio features
            </p>
          </div>
        </div>
      )}

      {renderActiveTab()}
    </AppShell>
  );
}

export default App;