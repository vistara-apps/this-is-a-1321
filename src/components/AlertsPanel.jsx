import React, { useState } from 'react'
import { Bell, Settings, Filter, Search, AlertTriangle, TrendingUp, Activity } from 'lucide-react'
import Card from './ui/Card'
import Button from './ui/Button'
import Input from './ui/Input'
import ToggleSwitch from './ui/ToggleSwitch'

const AlertsPanel = ({ alerts, setAlerts }) => {
  const [filterType, setFilterType] = useState('all')
  const [searchTerm, setSearchTerm] = useState('')
  const [alertSettings, setAlertSettings] = useState({
    tradeThreshold: 50000,
    whaleMovements: true,
    onChainDeposits: true,
    pushNotifications: true,
    telegramNotifications: false,
    xNotifications: false
  })

  const filteredAlerts = alerts.filter(alert => {
    const matchesFilter = filterType === 'all' || alert.type === filterType
    const matchesSearch = alert.exchange.toLowerCase().includes(searchTerm.toLowerCase())
    return matchesFilter && matchesSearch
  })

  const getAlertIcon = (type) => {
    switch (type) {
      case 'large_trade':
        return <TrendingUp className="h-5 w-5 text-warning" />
      case 'whale_movement':
        return <AlertTriangle className="h-5 w-5 text-danger" />
      case 'on_chain_deposit':
        return <Activity className="h-5 w-5 text-primary" />
      default:
        return <Bell className="h-5 w-5 text-neutral-500" />
    }
  }

  const getAlertDescription = (alert) => {
    switch (alert.type) {
      case 'large_trade':
        return `Large ${Number(alert.amount).toLocaleString()} PENGU trade on ${alert.exchange}`
      case 'whale_movement':
        return `Whale moved ${Number(alert.amount).toLocaleString()} PENGU from exchange wallet`
      case 'on_chain_deposit':
        return `${Number(alert.amount).toLocaleString()} PENGU deposited to ${alert.exchange}`
      default:
        return 'Unknown alert type'
    }
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl md:text-3xl font-bold">Alert Center</h1>
          <p className="text-neutral-500 mt-1">Manage your PENGU trading alerts</p>
        </div>
        <Button variant="primary" className="w-full sm:w-auto">
          <Settings className="h-4 w-4 mr-2" />
          Configure Alerts
        </Button>
      </div>

      {/* Settings Card */}
      <Card className="p-4 md:p-6">
        <h3 className="text-lg font-semibold mb-4">Alert Settings</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium mb-2">Trade Alert Threshold</label>
              <Input
                type="number"
                value={alertSettings.tradeThreshold}
                onChange={(e) => setAlertSettings(prev => ({ ...prev, tradeThreshold: e.target.value }))}
                placeholder="Minimum PENGU amount"
              />
              <p className="text-xs text-neutral-500 mt-1">Get alerted for trades above this amount</p>
            </div>
            
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <label className="text-sm font-medium">Whale Movements</label>
                <ToggleSwitch
                  checked={alertSettings.whaleMovements}
                  onChange={(checked) => setAlertSettings(prev => ({ ...prev, whaleMovements: checked }))}
                />
              </div>
              
              <div className="flex items-center justify-between">
                <label className="text-sm font-medium">On-chain Deposits</label>
                <ToggleSwitch
                  checked={alertSettings.onChainDeposits}
                  onChange={(checked) => setAlertSettings(prev => ({ ...prev, onChainDeposits: checked }))}
                />
              </div>
            </div>
          </div>
          
          <div className="space-y-4">
            <h4 className="font-medium">Notification Channels</h4>
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <label className="text-sm font-medium">Push Notifications</label>
                <ToggleSwitch
                  checked={alertSettings.pushNotifications}
                  onChange={(checked) => setAlertSettings(prev => ({ ...prev, pushNotifications: checked }))}
                />
              </div>
              
              <div className="flex items-center justify-between">
                <label className="text-sm font-medium">Telegram Bot</label>
                <ToggleSwitch
                  checked={alertSettings.telegramNotifications}
                  onChange={(checked) => setAlertSettings(prev => ({ ...prev, telegramNotifications: checked }))}
                />
              </div>
              
              <div className="flex items-center justify-between">
                <label className="text-sm font-medium">X (Twitter) DM</label>
                <ToggleSwitch
                  checked={alertSettings.xNotifications}
                  onChange={(checked) => setAlertSettings(prev => ({ ...prev, xNotifications: checked }))}
                />
              </div>
            </div>
          </div>
        </div>
      </Card>

      {/* Filters and Search */}
      <Card className="p-4 md:p-6">
        <div className="flex flex-col sm:flex-row gap-4">
          <div className="flex-1">
            <Input
              placeholder="Search alerts..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              icon={<Search className="h-4 w-4" />}
            />
          </div>
          <div className="flex gap-2">
            {['all', 'large_trade', 'whale_movement', 'on_chain_deposit'].map((type) => (
              <button
                key={type}
                onClick={() => setFilterType(type)}
                className={`px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
                  filterType === type
                    ? 'bg-pengu-green/20 text-pengu-green border border-pengu-green/30'
                    : 'bg-neutral-500/10 text-neutral-400 hover:text-neutral-100'
                }`}
              >
                {type === 'all' ? 'All' : type.replace('_', ' ').replace(/\b\w/g, l => l.toUpperCase())}
              </button>
            ))}
          </div>
        </div>
      </Card>

      {/* Alerts List */}
      <Card className="p-4 md:p-6">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-semibold">Recent Alerts</h3>
          <span className="text-sm text-neutral-500">{filteredAlerts.length} alerts</span>
        </div>
        
        <div className="space-y-3">
          {filteredAlerts.length === 0 ? (
            <div className="text-center py-8">
              <Bell className="h-8 w-8 text-neutral-500 mx-auto mb-2" />
              <p className="text-neutral-500">No alerts found</p>
            </div>
          ) : (
            filteredAlerts.map((alert) => (
              <div
                key={alert.id}
                className="flex items-start space-x-3 p-3 rounded-lg bg-neutral-500/5 hover:bg-neutral-500/10 transition-colors"
              >
                <div className="flex-shrink-0 mt-0.5">
                  {getAlertIcon(alert.type)}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-neutral-100">
                    {getAlertDescription(alert)}
                  </p>
                  <div className="flex items-center space-x-4 mt-1 text-xs text-neutral-500">
                    <span>{alert.timestamp.toLocaleString()}</span>
                    <span>Price: ${alert.price}</span>
                    <span className={`px-2 py-0.5 rounded-full font-medium ${
                      alert.severity === 'high' 
                        ? 'bg-danger/20 text-danger' 
                        : 'bg-warning/20 text-warning'
                    }`}>
                      {alert.severity}
                    </span>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>
      </Card>
    </div>
  )
}

export default AlertsPanel