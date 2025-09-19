import React, { useState } from 'react'
import { Plus, Trash2, Eye, Star, ExternalLink } from 'lucide-react'
import Card from './ui/Card'
import Button from './ui/Button'
import Input from './ui/Input'

const WatchlistPanel = ({ watchlist, setWatchlist }) => {
  const [newWallet, setNewWallet] = useState('')
  const [newTxHash, setNewTxHash] = useState('')

  const addWallet = () => {
    if (newWallet.trim()) {
      const wallet = {
        id: Date.now(),
        type: 'wallet',
        address: newWallet.trim(),
        label: `Wallet ${watchlist.filter(w => w.type === 'wallet').length + 1}`,
        balance: Math.floor(Math.random() * 1000000) + 10000,
        isWhale: Math.random() > 0.7,
        lastActivity: new Date()
      }
      setWatchlist(prev => [...prev, wallet])
      setNewWallet('')
    }
  }

  const addTransaction = () => {
    if (newTxHash.trim()) {
      const tx = {
        id: Date.now(),
        type: 'transaction',
        hash: newTxHash.trim(),
        label: `TX ${watchlist.filter(w => w.type === 'transaction').length + 1}`,
        amount: Math.floor(Math.random() * 500000) + 1000,
        status: Math.random() > 0.3 ? 'confirmed' : 'pending',
        timestamp: new Date()
      }
      setWatchlist(prev => [...prev, tx])
      setNewTxHash('')
    }
  }

  const removeItem = (id) => {
    setWatchlist(prev => prev.filter(item => item.id !== id))
  }

  const wallets = watchlist.filter(item => item.type === 'wallet')
  const transactions = watchlist.filter(item => item.type === 'transaction')

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl md:text-3xl font-bold">Watchlist</h1>
          <p className="text-neutral-500 mt-1">Monitor specific wallets and transactions</p>
        </div>
        <div className="text-sm text-neutral-500">
          {watchlist.length} items tracked
        </div>
      </div>

      {/* Add New Items */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card className="p-4 md:p-6">
          <h3 className="text-lg font-semibold mb-4">Add Wallet</h3>
          <div className="space-y-3">
            <Input
              placeholder="Enter wallet address (0x...)"
              value={newWallet}
              onChange={(e) => setNewWallet(e.target.value)}
            />
            <Button 
              variant="primary" 
              onClick={addWallet}
              className="w-full"
              disabled={!newWallet.trim()}
            >
              <Plus className="h-4 w-4 mr-2" />
              Add to Watchlist
            </Button>
          </div>
        </Card>

        <Card className="p-4 md:p-6">
          <h3 className="text-lg font-semibold mb-4">Add Transaction</h3>
          <div className="space-y-3">
            <Input
              placeholder="Enter transaction hash"
              value={newTxHash}
              onChange={(e) => setNewTxHash(e.target.value)}
            />
            <Button 
              variant="primary" 
              onClick={addTransaction}
              className="w-full"
              disabled={!newTxHash.trim()}
            >
              <Plus className="h-4 w-4 mr-2" />
              Track Transaction
            </Button>
          </div>
        </Card>
      </div>

      {/* Watched Wallets */}
      {wallets.length > 0 && (
        <Card className="p-4 md:p-6">
          <h3 className="text-lg font-semibold mb-4">Watched Wallets</h3>
          <div className="space-y-3">
            {wallets.map((wallet) => (
              <div
                key={wallet.id}
                className="flex items-center justify-between p-3 rounded-lg bg-neutral-500/5 hover:bg-neutral-500/10 transition-colors"
              >
                <div className="flex items-center space-x-3 flex-1 min-w-0">
                  <div className={`w-3 h-3 rounded-full ${wallet.isWhale ? 'bg-warning' : 'bg-primary'}`} />
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center space-x-2">
                      <p className="text-sm font-medium">{wallet.label}</p>
                      {wallet.isWhale && (
                        <span className="px-2 py-0.5 bg-warning/20 text-warning text-xs rounded-full font-medium">
                          Whale
                        </span>
                      )}
                    </div>
                    <p className="text-xs text-neutral-500 truncate">{wallet.address}</p>
                    <div className="flex items-center space-x-4 mt-1 text-xs text-neutral-500">
                      <span>Balance: {wallet.balance.toLocaleString()} PENGU</span>
                      <span>Last activity: {wallet.lastActivity.toLocaleDateString()}</span>
                    </div>
                  </div>
                </div>
                <div className="flex items-center space-x-2">
                  <button className="p-2 text-neutral-500 hover:text-neutral-100 rounded-lg hover:bg-neutral-500/10">
                    <ExternalLink className="h-4 w-4" />
                  </button>
                  <button 
                    onClick={() => removeItem(wallet.id)}
                    className="p-2 text-neutral-500 hover:text-danger rounded-lg hover:bg-danger/10"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </Card>
      )}

      {/* Tracked Transactions */}
      {transactions.length > 0 && (
        <Card className="p-4 md:p-6">
          <h3 className="text-lg font-semibold mb-4">Tracked Transactions</h3>
          <div className="space-y-3">
            {transactions.map((tx) => (
              <div
                key={tx.id}
                className="flex items-center justify-between p-3 rounded-lg bg-neutral-500/5 hover:bg-neutral-500/10 transition-colors"
              >
                <div className="flex items-center space-x-3 flex-1 min-w-0">
                  <div className={`w-3 h-3 rounded-full ${
                    tx.status === 'confirmed' ? 'bg-success' : 'bg-warning'
                  }`} />
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium">{tx.label}</p>
                    <p className="text-xs text-neutral-500 truncate">{tx.hash}</p>
                    <div className="flex items-center space-x-4 mt-1 text-xs text-neutral-500">
                      <span>Amount: {tx.amount.toLocaleString()} PENGU</span>
                      <span className={`px-2 py-0.5 rounded-full font-medium ${
                        tx.status === 'confirmed' 
                          ? 'bg-success/20 text-success' 
                          : 'bg-warning/20 text-warning'
                      }`}>
                        {tx.status}
                      </span>
                      <span>{tx.timestamp.toLocaleDateString()}</span>
                    </div>
                  </div>
                </div>
                <div className="flex items-center space-x-2">
                  <button className="p-2 text-neutral-500 hover:text-neutral-100 rounded-lg hover:bg-neutral-500/10">
                    <ExternalLink className="h-4 w-4" />
                  </button>
                  <button 
                    onClick={() => removeItem(tx.id)}
                    className="p-2 text-neutral-500 hover:text-danger rounded-lg hover:bg-danger/10"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </Card>
      )}

      {/* Empty State */}
      {watchlist.length === 0 && (
        <Card className="p-8 text-center">
          <Eye className="h-12 w-12 text-neutral-500 mx-auto mb-4" />
          <h3 className="text-lg font-semibold mb-2">Your watchlist is empty</h3>
          <p className="text-neutral-500 mb-4">
            Add wallet addresses or transaction hashes to start monitoring PENGU activity
          </p>
        </Card>
      )}
    </div>
  )
}

export default WatchlistPanel