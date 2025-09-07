import React from 'react';
import { Bell, TrendingUp, TrendingDown, Volume2, X } from 'lucide-react';
import { Alert } from '../types';

interface AlertNotificationProps {
  alert: Alert;
  onDismiss?: (alertId: string) => void;
  onToggleStatus?: (alertId: string) => void;
}

const AlertNotification: React.FC<AlertNotificationProps> = ({
  alert,
  onDismiss,
  onToggleStatus
}) => {
  const getAlertIcon = () => {
    switch (alert.type) {
      case 'price_above':
        return <TrendingUp className="text-success" size={20} />;
      case 'price_below':
        return <TrendingDown className="text-danger" size={20} />;
      case 'volume_spike':
        return <Volume2 className="text-accent" size={20} />;
      default:
        return <Bell className="text-accent" size={20} />;
    }
  };

  const getAlertDescription = () => {
    switch (alert.type) {
      case 'price_above':
        return `Price above $${alert.value.toLocaleString()}`;
      case 'price_below':
        return `Price below $${alert.value.toLocaleString()}`;
      case 'volume_spike':
        return `Volume spike above ${alert.value}%`;
      default:
        return 'Custom alert';
    }
  };

  const getStatusColor = () => {
    switch (alert.status) {
      case 'active':
        return 'text-accent bg-accent bg-opacity-10';
      case 'triggered':
        return 'text-success bg-success bg-opacity-10';
      case 'disabled':
        return 'text-text-secondary bg-gray-100';
      default:
        return 'text-text-secondary bg-gray-100';
    }
  };

  const formatDate = (timestamp: number) => {
    return new Date(timestamp).toLocaleDateString();
  };

  return (
    <div className={`card transition-all duration-150 ${
      alert.status === 'triggered' ? 'border-l-4 border-success' : ''
    } ${alert.status === 'disabled' ? 'opacity-60' : ''}`}>
      <div className="flex items-start justify-between">
        <div className="flex items-start space-x-3">
          {getAlertIcon()}
          <div className="flex-1">
            <div className="flex items-center space-x-2 mb-1">
              <span className="font-medium text-text-primary">
                {alert.assetId.toUpperCase()}
              </span>
              <span className={`text-xs px-2 py-1 rounded-full ${getStatusColor()}`}>
                {alert.status}
              </span>
            </div>
            <p className="text-sm text-text-secondary mb-1">
              {getAlertDescription()}
            </p>
            <p className="text-xs text-text-secondary">
              Created: {formatDate(alert.createdAt)}
            </p>
          </div>
        </div>

        <div className="flex items-center space-x-2">
          <button
            onClick={() => onToggleStatus?.(alert.alertId)}
            className="p-1 hover:bg-gray-100 rounded"
            title={alert.status === 'active' ? 'Disable' : 'Enable'}
          >
            <Bell size={16} className={alert.status === 'active' ? 'text-accent' : 'text-text-secondary'} />
          </button>
          <button
            onClick={() => onDismiss?.(alert.alertId)}
            className="p-1 hover:bg-gray-100 rounded"
            title="Remove alert"
          >
            <X size={16} className="text-text-secondary" />
          </button>
        </div>
      </div>
    </div>
  );
};

export default AlertNotification;