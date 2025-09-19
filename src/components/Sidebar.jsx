import React from 'react'
import { X, BarChart3, Bell, Bookmark, Settings, CreditCard, Activity } from 'lucide-react'

const Sidebar = ({ activeTab, setActiveTab, sidebarOpen, setSidebarOpen }) => {
  const navigation = [
    { id: 'dashboard', name: 'Dashboard', icon: BarChart3 },
    { id: 'alerts', name: 'Alerts', icon: Bell },
    { id: 'watchlist', name: 'Watchlist', icon: Bookmark },
    { id: 'settings', name: 'Settings', icon: Settings },
    { id: 'pricing', name: 'Pricing', icon: CreditCard },
  ]

  return (
    <>
      {/* Mobile backdrop */}
      {sidebarOpen && (
        <div 
          className="fixed inset-0 bg-black/50 z-40 md:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}
      
      {/* Sidebar */}
      <div className={`
        fixed md:relative inset-y-0 left-0 z-50 md:z-0
        w-64 bg-surface border-r border-neutral-500/20
        transform transition-transform duration-200 ease-in-out
        ${sidebarOpen ? 'translate-x-0' : '-translate-x-full md:translate-x-0'}
      `}>
        <div className="flex flex-col h-full">
          {/* Mobile close button */}
          <div className="flex items-center justify-between p-4 md:hidden">
            <div className="flex items-center space-x-3">
              <div className="w-8 h-8 bg-pengu-green rounded-lg flex items-center justify-center">
                <span className="text-black font-bold text-sm">P</span>
              </div>
              <h1 className="text-lg font-bold">PENGU Tracker</h1>
            </div>
            <button
              onClick={() => setSidebarOpen(false)}
              className="p-2 rounded-md text-neutral-500 hover:text-neutral-100"
            >
              <X className="h-5 w-5" />
            </button>
          </div>
          
          {/* Navigation */}
          <nav className="flex-1 px-4 py-4 md:py-6 space-y-2">
            {navigation.map((item) => {
              const Icon = item.icon
              return (
                <button
                  key={item.id}
                  onClick={() => {
                    setActiveTab(item.id)
                    setSidebarOpen(false)
                  }}
                  className={`
                    w-full flex items-center space-x-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors
                    ${activeTab === item.id 
                      ? 'bg-pengu-green/10 text-pengu-green border border-pengu-green/20' 
                      : 'text-neutral-500 hover:text-neutral-100 hover:bg-neutral-500/10'
                    }
                  `}
                >
                  <Icon className="h-5 w-5" />
                  <span>{item.name}</span>
                </button>
              )
            })}
          </nav>
          
          {/* Subscription status */}
          <div className="p-4 border-t border-neutral-500/20">
            <div className="bg-pengu-green/10 border border-pengu-green/20 rounded-lg p-3">
              <div className="flex items-center space-x-2 mb-2">
                <Activity className="h-4 w-4 text-pengu-green" />
                <span className="text-sm font-medium text-pengu-green">Free Tier</span>
              </div>
              <p className="text-xs text-neutral-400 mb-2">3/5 daily alerts used</p>
              <button className="w-full bg-pengu-green text-black text-xs font-semibold py-1.5 rounded-md hover:bg-pengu-green/90 transition-colors">
                Upgrade Now
              </button>
            </div>
          </div>
        </div>
      </div>
    </>
  )
}

export default Sidebar