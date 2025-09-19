import React from 'react'
import { Menu, Bell, Search } from 'lucide-react'

const Header = ({ setSidebarOpen, alertCount }) => {
  return (
    <header className="bg-surface border-b border-neutral-500/20 px-4 py-3 md:px-6">
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-4">
          <button
            onClick={() => setSidebarOpen(true)}
            className="md:hidden p-2 rounded-md text-neutral-500 hover:text-neutral-100 hover:bg-neutral-500/10"
          >
            <Menu className="h-6 w-6" />
          </button>
          
          <div className="flex items-center space-x-3">
            <div className="w-8 h-8 bg-pengu-green rounded-lg flex items-center justify-center">
              <span className="text-black font-bold text-sm">P</span>
            </div>
            <h1 className="text-xl font-bold hidden sm:block">PENGU Tracker</h1>
          </div>
        </div>
        
        <div className="flex items-center space-x-4">
          <div className="hidden md:flex items-center space-x-2 bg-bg rounded-lg px-3 py-2 min-w-64">
            <Search className="h-4 w-4 text-neutral-500" />
            <input
              type="text"
              placeholder="Search trades, wallets..."
              className="bg-transparent border-none outline-none text-sm text-neutral-100 placeholder-neutral-500 flex-1"
            />
          </div>
          
          <div className="relative">
            <button className="p-2 rounded-lg text-neutral-500 hover:text-neutral-100 hover:bg-neutral-500/10 relative">
              <Bell className="h-5 w-5" />
              {alertCount > 0 && (
                <span className="absolute -top-1 -right-1 bg-pengu-green text-black text-xs font-bold rounded-full h-5 w-5 flex items-center justify-center">
                  {alertCount > 9 ? '9+' : alertCount}
                </span>
              )}
            </button>
          </div>
          
          <div className="w-8 h-8 bg-neutral-500 rounded-full"></div>
        </div>
      </div>
    </header>
  )
}

export default Header