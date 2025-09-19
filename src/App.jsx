import React, { useState, useEffect } from 'react'
import { Bell, TrendingUp, Wallet, Settings, Menu, X, AlertTriangle, Activity } from 'lucide-react'
import Dashboard from './components/Dashboard'
import AlertsPanel from './components/AlertsPanel'
import WatchlistPanel from './components/WatchlistPanel'
import SettingsPanel from './components/SettingsPanel'
import PricingPanel from './components/PricingPanel'
import Sidebar from './components/Sidebar'
import Header from './components/Header'

function App() {
  const [activeTab, setActiveTab] = useState('dashboard')
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const [alerts, setAlerts] = useState([])
  const [watchlist, setWatchlist] = useState([])
  
  // Simulate real-time alerts
  useEffect(() => {
    const interval = setInterval(() => {
      const alertTypes = ['large_trade', 'whale_movement', 'on_chain_deposit']
      const exchanges = ['Binance', 'Coinbase', 'Kraken', 'Bybit']
      const randomAlert = {
        id: Date.now(),
        type: alertTypes[Math.floor(Math.random() * alertTypes.length)],
        exchange: exchanges[Math.floor(Math.random() * exchanges.length)],
        amount: (Math.random() * 1000000 + 50000).toFixed(0),
        price: (Math.random() * 0.1 + 0.03).toFixed(4),
        timestamp: new Date(),
        severity: Math.random() > 0.7 ? 'high' : 'medium'
      }
      
      setAlerts(prev => [randomAlert, ...prev.slice(0, 9)])
    }, 8000)
    
    return () => clearInterval(interval)
  }, [])

  const renderContent = () => {
    switch (activeTab) {
      case 'dashboard':
        return <Dashboard alerts={alerts} />
      case 'alerts':
        return <AlertsPanel alerts={alerts} setAlerts={setAlerts} />
      case 'watchlist':
        return <WatchlistPanel watchlist={watchlist} setWatchlist={setWatchlist} />
      case 'settings':
        return <SettingsPanel />
      case 'pricing':
        return <PricingPanel />
      default:
        return <Dashboard alerts={alerts} />
    }
  }

  return (
    <div className="min-h-screen bg-bg text-neutral-100">
      <div className="flex h-screen overflow-hidden">
        {/* Sidebar */}
        <Sidebar 
          activeTab={activeTab} 
          setActiveTab={setActiveTab}
          sidebarOpen={sidebarOpen}
          setSidebarOpen={setSidebarOpen}
        />
        
        {/* Main content */}
        <div className="flex-1 flex flex-col overflow-hidden">
          <Header 
            setSidebarOpen={setSidebarOpen}
            alertCount={alerts.length}
          />
          
          <main className="flex-1 overflow-x-hidden overflow-y-auto bg-bg p-4 md:p-6">
            <div className="max-w-7xl mx-auto">
              {renderContent()}
            </div>
          </main>
        </div>
      </div>
    </div>
  )
}

export default App