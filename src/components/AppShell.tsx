import React from 'react';
import { Wallet, TrendingUp, Bell, Eye } from 'lucide-react';
import { TabType } from '../types';

interface AppShellProps {
  children: React.ReactNode;
  activeTab: TabType;
  onTabChange: (tab: TabType) => void;
  onWalletConnect: () => void;
  isWalletConnected: boolean;
}

const AppShell: React.FC<AppShellProps> = ({
  children,
  activeTab,
  onTabChange,
  onWalletConnect,
  isWalletConnected
}) => {
  const tabs = [
    { id: 'portfolio' as TabType, label: 'Portfolio', icon: Wallet },
    { id: 'watchlist' as TabType, label: 'Watchlist', icon: Eye },
    { id: 'trends' as TabType, label: 'Trends', icon: TrendingUp },
    { id: 'alerts' as TabType, label: 'Alerts', icon: Bell },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-600 via-purple-600 to-purple-800">
      <div className="max-w-lg mx-auto bg-bg min-h-screen">
        {/* Header */}
        <header className="bg-surface shadow-card px-4 py-3 flex items-center justify-between">
          <div>
            <h1 className="text-xl font-bold text-primary">TokenTracker</h1>
            <p className="text-sm text-text-secondary">Crypto Portfolio Tracker</p>
          </div>
          <button
            onClick={onWalletConnect}
            className={`px-4 py-2 rounded-md font-medium transition-all duration-150 ${
              isWalletConnected
                ? 'bg-success text-white'
                : 'bg-accent text-white hover:bg-opacity-90'
            }`}
          >
            {isWalletConnected ? 'Connected' : 'Connect Wallet'}
          </button>
        </header>

        {/* Main Content */}
        <main className="flex-1 p-4">
          {children}
        </main>

        {/* Bottom Navigation */}
        <nav className="bg-surface border-t border-gray-200 px-4 py-2">
          <div className="flex justify-around">
            {tabs.map((tab) => {
              const Icon = tab.icon;
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  onClick={() => onTabChange(tab.id)}
                  className={`flex flex-col items-center py-2 px-3 rounded-md transition-all duration-150 ${
                    isActive
                      ? 'text-accent bg-accent bg-opacity-10'
                      : 'text-text-secondary hover:text-accent'
                  }`}
                >
                  <Icon size={20} />
                  <span className="text-xs mt-1">{tab.label}</span>
                </button>
              );
            })}
          </div>
        </nav>
      </div>
    </div>
  );
};

export default AppShell;