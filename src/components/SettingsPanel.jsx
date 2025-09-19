import React, { useState } from 'react'
import { User, Bell, Shield, CreditCard, Download, Upload } from 'lucide-react'
import Card from './ui/Card'
import Button from './ui/Button'
import Input from './ui/Input'
import ToggleSwitch from './ui/ToggleSwitch'

const SettingsPanel = () => {
  const [profile, setProfile] = useState({
    email: 'user@example.com',
    username: 'pengufan123',
    timezone: 'UTC-5'
  })

  const [notifications, setNotifications] = useState({
    email: true,
    push: true,
    sms: false,
    telegram: false,
    quietHours: true,
    quietStart: '22:00',
    quietEnd: '08:00'
  })

  const [security, setSecurity] = useState({
    twoFactor: false,
    sessionTimeout: '24',
    apiAccess: false
  })

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl md:text-3xl font-bold">Settings</h1>
        <p className="text-neutral-500 mt-1">Manage your account and preferences</p>
      </div>

      {/* Profile Settings */}
      <Card className="p-4 md:p-6">
        <div className="flex items-center space-x-3 mb-6">
          <User className="h-6 w-6 text-pengu-green" />
          <h3 className="text-lg font-semibold">Profile</h3>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium mb-2">Email Address</label>
            <Input
              type="email"
              value={profile.email}
              onChange={(e) => setProfile(prev => ({ ...prev, email: e.target.value }))}
            />
          </div>
          
          <div>
            <label className="block text-sm font-medium mb-2">Username</label>
            <Input
              value={profile.username}
              onChange={(e) => setProfile(prev => ({ ...prev, username: e.target.value }))}
            />
          </div>
          
          <div>
            <label className="block text-sm font-medium mb-2">Timezone</label>
            <select 
              value={profile.timezone}
              onChange={(e) => setProfile(prev => ({ ...prev, timezone: e.target.value }))}
              className="w-full px-3 py-2 bg-bg border border-neutral-500/30 rounded-lg text-neutral-100 focus:outline-none focus:border-pengu-green"
            >
              <option value="UTC-8">Pacific Time (UTC-8)</option>
              <option value="UTC-5">Eastern Time (UTC-5)</option>
              <option value="UTC+0">UTC</option>
              <option value="UTC+1">Central European Time (UTC+1)</option>
              <option value="UTC+8">Singapore Time (UTC+8)</option>
            </select>
          </div>
        </div>
        
        <div className="flex justify-end mt-6">
          <Button variant="primary">Save Profile</Button>
        </div>
      </Card>

      {/* Notification Settings */}
      <Card className="p-4 md:p-6">
        <div className="flex items-center space-x-3 mb-6">
          <Bell className="h-6 w-6 text-pengu-green" />
          <h3 className="text-lg font-semibold">Notifications</h3>
        </div>
        
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="font-medium">Email Notifications</p>
              <p className="text-sm text-neutral-500">Receive alerts via email</p>
            </div>
            <ToggleSwitch
              checked={notifications.email}
              onChange={(checked) => setNotifications(prev => ({ ...prev, email: checked }))}
            />
          </div>
          
          <div className="flex items-center justify-between">
            <div>
              <p className="font-medium">Push Notifications</p>
              <p className="text-sm text-neutral-500">Browser push notifications</p>
            </div>
            <ToggleSwitch
              checked={notifications.push}
              onChange={(checked) => setNotifications(prev => ({ ...prev, push: checked }))}
            />
          </div>
          
          <div className="flex items-center justify-between">
            <div>
              <p className="font-medium">SMS Notifications</p>
              <p className="text-sm text-neutral-500">Text message alerts (Premium)</p>
            </div>
            <ToggleSwitch
              checked={notifications.sms}
              onChange={(checked) => setNotifications(prev => ({ ...prev, sms: checked }))}
            />
          </div>
          
          <div className="flex items-center justify-between">
            <div>
              <p className="font-medium">Telegram Bot</p>
              <p className="text-sm text-neutral-500">Connect your Telegram account</p>
            </div>
            <ToggleSwitch
              checked={notifications.telegram}
              onChange={(checked) => setNotifications(prev => ({ ...prev, telegram: checked }))}
            />
          </div>
          
          <hr className="border-neutral-500/20" />
          
          <div className="flex items-center justify-between">
            <div>
              <p className="font-medium">Quiet Hours</p>
              <p className="text-sm text-neutral-500">Disable notifications during specified hours</p>
            </div>
            <ToggleSwitch
              checked={notifications.quietHours}
              onChange={(checked) => setNotifications(prev => ({ ...prev, quietHours: checked }))}
            />
          </div>
          
          {notifications.quietHours && (
            <div className="grid grid-cols-2 gap-4 ml-4">
              <div>
                <label className="block text-sm font-medium mb-2">Start Time</label>
                <Input
                  type="time"
                  value={notifications.quietStart}
                  onChange={(e) => setNotifications(prev => ({ ...prev, quietStart: e.target.value }))}
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-2">End Time</label>
                <Input
                  type="time"
                  value={notifications.quietEnd}
                  onChange={(e) => setNotifications(prev => ({ ...prev, quietEnd: e.target.value }))}
                />
              </div>
            </div>
          )}
        </div>
      </Card>

      {/* Security Settings */}
      <Card className="p-4 md:p-6">
        <div className="flex items-center space-x-3 mb-6">
          <Shield className="h-6 w-6 text-pengu-green" />
          <h3 className="text-lg font-semibold">Security</h3>
        </div>
        
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="font-medium">Two-Factor Authentication</p>
              <p className="text-sm text-neutral-500">Add an extra layer of security</p>
            </div>
            <ToggleSwitch
              checked={security.twoFactor}
              onChange={(checked) => setSecurity(prev => ({ ...prev, twoFactor: checked }))}
            />
          </div>
          
          <div>
            <label className="block text-sm font-medium mb-2">Session Timeout (hours)</label>
            <select 
              value={security.sessionTimeout}
              onChange={(e) => setSecurity(prev => ({ ...prev, sessionTimeout: e.target.value }))}
              className="w-full px-3 py-2 bg-bg border border-neutral-500/30 rounded-lg text-neutral-100 focus:outline-none focus:border-pengu-green"
            >
              <option value="1">1 hour</option>
              <option value="6">6 hours</option>
              <option value="24">24 hours</option>
              <option value="168">1 week</option>
            </select>
          </div>
          
          <div className="flex items-center justify-between">
            <div>
              <p className="font-medium">API Access</p>
              <p className="text-sm text-neutral-500">Enable API access for third-party apps</p>
            </div>
            <ToggleSwitch
              checked={security.apiAccess}
              onChange={(checked) => setSecurity(prev => ({ ...prev, apiAccess: checked }))}
            />
          </div>
        </div>
      </Card>

      {/* Data Management */}
      <Card className="p-4 md:p-6">
        <div className="flex items-center space-x-3 mb-6">
          <Download className="h-6 w-6 text-pengu-green" />
          <h3 className="text-lg font-semibold">Data Management</h3>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <Button variant="outline" className="flex items-center justify-center">
            <Download className="h-4 w-4 mr-2" />
            Export Data
          </Button>
          
          <Button variant="outline" className="flex items-center justify-center">
            <Upload className="h-4 w-4 mr-2" />
            Import Settings
          </Button>
        </div>
        
        <hr className="border-neutral-500/20 my-6" />
        
        <div className="text-center">
          <h4 className="font-medium text-danger mb-2">Danger Zone</h4>
          <p className="text-sm text-neutral-500 mb-4">
            These actions are permanent and cannot be undone
          </p>
          <Button variant="destructive">Delete Account</Button>
        </div>
      </Card>
    </div>
  )
}

export default SettingsPanel