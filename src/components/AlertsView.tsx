import React, { useState } from 'react';
import { Bell, Plus, AlertTriangle } from 'lucide-react';
import AlertNotification from './AlertNotification';
import { Alert, Asset } from '../types';

interface AlertsViewProps {
  alerts: Alert[];
  assets: Asset[];
  onCreateAlert: (assetId: string, type: Alert['type'], value: number) => void;
  onDismissAlert: (alertId: string) => void;
  onToggleAlertStatus: (alertId: string) => void;
}

const AlertsView: React.FC<AlertsViewProps> = ({
  alerts,
  assets,
  onCreateAlert,
  onDismissAlert,
  onToggleAlertStatus
}) => {
  const [showCreateAlert, setShowCreateAlert] = useState(false);
  const [selectedAsset, setSelectedAsset] = useState('');
  const [alertType, setAlertType] = useState<Alert['type']>('price_above');
  const [alertValue, setAlertValue] = useState('');

  const handleCreateAlert = () => {
    if (selectedAsset && alertValue) {
      onCreateAlert(selectedAsset, alertType, parseFloat(alertValue));
      setSelectedAsset('');
      setAlertValue('');
      setShowCreateAlert(false);
    }
  };

  const activeAlerts = alerts.filter(alert => alert.status === 'active');
  const triggeredAlerts = alerts.filter(alert => alert.status === 'triggered');

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Header */}
      <div className="flex items-center justify-between">
        <h2 className="text-lg font-bold text-text-primary">Price Alerts</h2>
        <button
          onClick={() => setShowCreateAlert(!showCreateAlert)}
          className="btn-primary"
        >
          <Plus size={16} className="mr-2" />
          {showCreateAlert ? 'Cancel' : 'Create Alert'}
        </button>
      </div>

      {/* Create Alert Form */}
      {showCreateAlert && (
        <div className="card">
          <h3 className="font-medium text-text-primary mb-4">Create New Alert</h3>
          <div className="space-y-4">
            <div>
              <label className="block text-sm text-text-secondary mb-2">Asset</label>
              <select
                value={selectedAsset}
                onChange={(e) => setSelectedAsset(e.target.value)}
                className="w-full p-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-accent"
              >
                <option value="">Select an asset</option>
                {assets.map((asset) => (
                  <option key={asset.assetId} value={asset.assetId}>
                    {asset.name} ({asset.symbol})
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-sm text-text-secondary mb-2">Alert Type</label>
              <select
                value={alertType}
                onChange={(e) => setAlertType(e.target.value as Alert['type'])}
                className="w-full p-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-accent"
              >
                <option value="price_above">Price Above</option>
                <option value="price_below">Price Below</option>
                <option value="volume_spike">Volume Spike %</option>
              </select>
            </div>

            <div>
              <label className="block text-sm text-text-secondary mb-2">
                {alertType === 'volume_spike' ? 'Percentage' : 'Price ($)'}
              </label>
              <input
                type="number"
                value={alertValue}
                onChange={(e) => setAlertValue(e.target.value)}
                placeholder={alertType === 'volume_spike' ? 'Enter percentage' : 'Enter price'}
                className="w-full p-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-accent"
              />
            </div>

            <button
              onClick={handleCreateAlert}
              disabled={!selectedAsset || !alertValue}
              className="w-full btn-primary disabled:opacity-50 disabled:cursor-not-allowed"
            >
              Create Alert
            </button>
          </div>
        </div>
      )}

      {/* Triggered Alerts */}
      {triggeredAlerts.length > 0 && (
        <div>
          <div className="flex items-center space-x-2 mb-3">
            <AlertTriangle className="text-orange-500" size={20} />
            <h3 className="font-medium text-text-primary">Triggered Alerts</h3>
          </div>
          <div className="space-y-3">
            {triggeredAlerts.map((alert) => (
              <AlertNotification
                key={alert.alertId}
                alert={alert}
                onDismiss={onDismissAlert}
                onToggleStatus={onToggleAlertStatus}
              />
            ))}
          </div>
        </div>
      )}

      {/* Active Alerts */}
      {activeAlerts.length > 0 && (
        <div>
          <div className="flex items-center space-x-2 mb-3">
            <Bell className="text-accent" size={20} />
            <h3 className="font-medium text-text-primary">Active Alerts</h3>
          </div>
          <div className="space-y-3">
            {activeAlerts.map((alert) => (
              <AlertNotification
                key={alert.alertId}
                alert={alert}
                onDismiss={onDismissAlert}
                onToggleStatus={onToggleAlertStatus}
              />
            ))}
          </div>
        </div>
      )}

      {/* Empty State */}
      {alerts.length === 0 && !showCreateAlert && (
        <div className="text-center py-12">
          <Bell size={48} className="mx-auto text-text-secondary mb-4" />
          <h3 className="text-lg font-medium text-text-primary mb-2">No Alerts Set</h3>
          <p className="text-text-secondary mb-4">Create alerts to stay informed about price movements</p>
          <button
            onClick={() => setShowCreateAlert(true)}
            className="btn-primary"
          >
            Create Your First Alert
          </button>
        </div>
      )}
    </div>
  );
};

export default AlertsView;