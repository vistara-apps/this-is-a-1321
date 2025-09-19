import React, { useState, useEffect } from 'react'
import { TrendingUp, TrendingDown, Activity, DollarSign, Users, Zap } from 'lucide-react'
import { LineChart, Line, XAxis, YAxis, ResponsiveContainer, AreaChart, Area } from 'recharts'
import Card from './ui/Card'
import AlertBanner from './ui/AlertBanner'

const Dashboard = ({ alerts }) => {
  const [priceData, setPriceData] = useState([])
  const [volumeData, setVolumeData] = useState([])
  const [stats, setStats] = useState({
    currentPrice: 0.0456,
    priceChange: 12.5,
    volume24h: 145689000,
    marketCap: 456000000,
    whaleActivity: 23
  })

  // Generate mock chart data
  useEffect(() => {
    const generatePriceData = () => {
      const data = []
      let price = 0.042
      for (let i = 0; i < 24; i++) {
        price += (Math.random() - 0.5) * 0.002
        data.push({
          time: `${i}:00`,
          price: price,
          volume: Math.random() * 1000000 + 500000
        })
      }
      setPriceData(data)
      setVolumeData(data)
    }
    
    generatePriceData()
    const interval = setInterval(generatePriceData, 30000)
    return () => clearInterval(interval)
  }, [])

  const recentAlerts = alerts.slice(0, 3)

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl md:text-3xl font-bold">PENGU Dashboard</h1>
          <p className="text-neutral-500 mt-1">Real-time tracking and analytics</p>
        </div>
        <div className="flex items-center space-x-2">
          <div className="flex items-center space-x-1 text-sm">
            <div className="w-2 h-2 bg-pengu-green rounded-full animate-pulse"></div>
            <span className="text-neutral-400">Live</span>
          </div>
        </div>
      </div>

      {/* Recent Alerts Banner */}
      {recentAlerts.length > 0 && (
        <AlertBanner 
          type={recentAlerts[0].severity === 'high' ? 'warning' : 'info'}
          title="Recent Activity"
          message={`${recentAlerts[0].amount} PENGU traded on ${recentAlerts[0].exchange} - $${recentAlerts[0].price}`}
        />
      )}

      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
        <Card className="p-4 md:p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-neutral-500">PENGU Price</p>
              <p className="text-xl md:text-2xl font-bold">${stats.currentPrice}</p>
              <div className="flex items-center space-x-1 mt-1">
                <TrendingUp className="h-4 w-4 text-pengu-green" />
                <span className="text-sm text-pengu-green">+{stats.priceChange}%</span>
              </div>
            </div>
            <DollarSign className="h-8 w-8 text-pengu-green" />
          </div>
        </Card>

        <Card className="p-4 md:p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-neutral-500">24h Volume</p>
              <p className="text-xl md:text-2xl font-bold">${(stats.volume24h / 1000000).toFixed(1)}M</p>
              <div className="flex items-center space-x-1 mt-1">
                <Activity className="h-4 w-4 text-blue-400" />
                <span className="text-sm text-blue-400">Active</span>
              </div>
            </div>
            <Activity className="h-8 w-8 text-blue-400" />
          </div>
        </Card>

        <Card className="p-4 md:p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-neutral-500">Market Cap</p>
              <p className="text-xl md:text-2xl font-bold">${(stats.marketCap / 1000000).toFixed(0)}M</p>
              <div className="flex items-center space-x-1 mt-1">
                <TrendingUp className="h-4 w-4 text-accent" />
                <span className="text-sm text-accent">Growing</span>
              </div>
            </div>
            <TrendingUp className="h-8 w-8 text-accent" />
          </div>
        </Card>

        <Card className="p-4 md:p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-neutral-500">Whale Activity</p>
              <p className="text-xl md:text-2xl font-bold">{stats.whaleActivity}</p>
              <div className="flex items-center space-x-1 mt-1">
                <Users className="h-4 w-4 text-warning" />
                <span className="text-sm text-warning">High</span>
              </div>
            </div>
            <Users className="h-8 w-8 text-warning" />
          </div>
        </Card>
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card className="p-4 md:p-6">
          <h3 className="text-lg font-semibold mb-4">Price Chart (24h)</h3>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={priceData}>
                <XAxis dataKey="time" axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#64748b' }} />
                <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#64748b' }} />
                <Line 
                  type="monotone" 
                  dataKey="price" 
                  stroke="#00ff00" 
                  strokeWidth={2} 
                  dot={false}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </Card>

        <Card className="p-4 md:p-6">
          <h3 className="text-lg font-semibold mb-4">Volume Chart (24h)</h3>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={volumeData}>
                <XAxis dataKey="time" axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#64748b' }} />
                <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#64748b' }} />
                <Area 
                  type="monotone" 
                  dataKey="volume" 
                  stroke="#3b82f6" 
                  fill="#3b82f6" 
                  fillOpacity={0.2}
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </Card>
      </div>

      {/* Recent Activity */}
      <Card className="p-4 md:p-6">
        <h3 className="text-lg font-semibold mb-4">Recent Large Trades</h3>
        <div className="overflow-x-auto">
          <table className="w-full min-w-full">
            <thead>
              <tr className="text-left text-sm text-neutral-500 border-b border-neutral-500/20">
                <th className="pb-3">Time</th>
                <th className="pb-3">Exchange</th>
                <th className="pb-3">Amount</th>
                <th className="pb-3">Price</th>
                <th className="pb-3">Type</th>
              </tr>
            </thead>
            <tbody className="space-y-2">
              {alerts.slice(0, 5).map((alert) => (
                <tr key={alert.id} className="border-b border-neutral-500/10">
                  <td className="py-3 text-sm">
                    {alert.timestamp.toLocaleTimeString()}
                  </td>
                  <td className="py-3 text-sm">{alert.exchange}</td>
                  <td className="py-3 text-sm font-medium">
                    {Number(alert.amount).toLocaleString()} PENGU
                  </td>
                  <td className="py-3 text-sm">${alert.price}</td>
                  <td className="py-3">
                    <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                      alert.severity === 'high' 
                        ? 'bg-danger/20 text-danger' 
                        : 'bg-warning/20 text-warning'
                    }`}>
                      {alert.severity === 'high' ? 'Whale' : 'Large'}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  )
}

export default Dashboard