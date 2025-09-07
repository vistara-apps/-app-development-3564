import { Asset, PortfolioEntry, TrendScan, Alert } from '../types';

export const mockAssets: Asset[] = [
  {
    assetId: 'bitcoin',
    symbol: 'BTC',
    name: 'Bitcoin',
    currentPrice: 67420.50,
    priceChange24h: 2.45,
    image: 'https://coin-images.coingecko.com/coins/images/1/small/bitcoin.png',
    marketCap: 1324567890123,
    volume24h: 23456789012
  },
  {
    assetId: 'ethereum',
    symbol: 'ETH',
    name: 'Ethereum',
    currentPrice: 3842.30,
    priceChange24h: -1.23,
    image: 'https://coin-images.coingecko.com/coins/images/279/small/ethereum.png',
    marketCap: 461234567890,
    volume24h: 12345678901
  },
  {
    assetId: 'base-protocol',
    symbol: 'BASE',
    name: 'Base Protocol',
    currentPrice: 0.45,
    priceChange24h: 15.67,
    image: 'https://coin-images.coingecko.com/coins/images/18834/small/base.png',
    marketCap: 45000000,
    volume24h: 1234567
  },
  {
    assetId: 'uniswap',
    symbol: 'UNI',
    name: 'Uniswap',
    currentPrice: 8.92,
    priceChange24h: 3.21,
    image: 'https://coin-images.coingecko.com/coins/images/12504/small/uniswap-uni.png',
    marketCap: 5345678901,
    volume24h: 345678901
  },
  {
    assetId: 'chainlink',
    symbol: 'LINK',
    name: 'Chainlink',
    currentPrice: 14.78,
    priceChange24h: -0.87,
    image: 'https://coin-images.coingecko.com/coins/images/877/small/chainlink-new-logo.png',
    marketCap: 8765432101,
    volume24h: 456789012
  }
];

export const mockPortfolio: PortfolioEntry[] = [
  {
    userId: 'user1',
    assetId: 'bitcoin',
    quantity: 0.025,
    buyPrice: 58000,
    buyTimestamp: Date.now() - 86400000 * 30,
    currentValue: 1685.51,
    profitLoss: 235.51,
    profitLossPercentage: 16.23
  },
  {
    userId: 'user1',
    assetId: 'ethereum',
    quantity: 1.5,
    buyPrice: 3200,
    buyTimestamp: Date.now() - 86400000 * 15,
    currentValue: 5763.45,
    profitLoss: 963.45,
    profitLossPercentage: 20.07
  },
  {
    userId: 'user1',
    assetId: 'base-protocol',
    quantity: 10000,
    buyPrice: 0.32,
    buyTimestamp: Date.now() - 86400000 * 7,
    currentValue: 4500,
    profitLoss: 1300,
    profitLossPercentage: 40.63
  }
];

export const mockTrends: TrendScan[] = [
  {
    scanId: 'trend1',
    tokenSymbol: 'DEGEN',
    trendType: 'volume_spike',
    timestamp: Date.now() - 3600000,
    score: 95,
    changePercentage: 245.67,
    reason: 'Volume increased 245% in last 24h'
  },
  {
    scanId: 'trend2',
    tokenSymbol: 'HIGHER',
    trendType: 'social_mentions',
    timestamp: Date.now() - 7200000,
    score: 88,
    changePercentage: 156.23,
    reason: 'Social mentions up 156% on Farcaster'
  },
  {
    scanId: 'trend3',
    tokenSymbol: 'BALD',
    trendType: 'price_momentum',
    timestamp: Date.now() - 1800000,
    score: 92,
    changePercentage: 89.45,
    reason: 'Price momentum building with 89% gain'
  }
];

export const mockAlerts: Alert[] = [
  {
    alertId: 'alert1',
    userId: 'user1',
    assetId: 'bitcoin',
    type: 'price_above',
    value: 70000,
    status: 'active',
    createdAt: Date.now() - 86400000
  },
  {
    alertId: 'alert2',
    userId: 'user1',
    assetId: 'ethereum',
    type: 'price_below',
    value: 3500,
    status: 'triggered',
    createdAt: Date.now() - 86400000 * 2
  }
];