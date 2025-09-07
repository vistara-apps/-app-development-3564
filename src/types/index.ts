export interface User {
  userId: string;
  farcasterId?: string;
  connectedWallets: string[];
  watchlist: string[];
  notificationSettings: NotificationSettings;
}

export interface Asset {
  assetId: string;
  symbol: string;
  name: string;
  currentPrice: number;
  priceChange24h: number;
  image?: string;
  marketCap?: number;
  volume24h?: number;
}

export interface PortfolioEntry {
  userId: string;
  assetId: string;
  quantity: number;
  buyPrice: number;
  buyTimestamp: number;
  sellPrice?: number;
  sellTimestamp?: number;
  currentValue: number;
  profitLoss: number;
  profitLossPercentage: number;
}

export interface Alert {
  alertId: string;
  userId: string;
  assetId: string;
  type: 'price_above' | 'price_below' | 'volume_spike';
  value: number;
  status: 'active' | 'triggered' | 'disabled';
  createdAt: number;
}

export interface TrendScan {
  scanId: string;
  tokenSymbol: string;
  trendType: 'volume_spike' | 'social_mentions' | 'price_momentum';
  timestamp: number;
  score: number;
  changePercentage: number;
  reason: string;
}

export interface NotificationSettings {
  priceAlerts: boolean;
  trendAlerts: boolean;
  portfolioUpdates: boolean;
}

export type TabType = 'portfolio' | 'watchlist' | 'trends' | 'alerts';