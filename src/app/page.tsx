'use client'

import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import Header from '@/components/layout/Header'
import MarketOverview from '@/components/dashboard/MarketOverview'
import { useAuthStore } from '@/store/authStore'
import { 
  ChartBarIcon,
  CpuChipIcon,
  WalletIcon,
  BellIcon,
  Cog6ToothIcon,
  ShieldCheckIcon
} from '@heroicons/react/24/outline'

export default function Home() {
  const [activeTab, setActiveTab] = useState<'overview' | 'predictions' | 'portfolio' | 'alerts' | 'settings' | 'admin'>('overview')
  const { user, isAdmin, isLoading } = useAuthStore()

  const tabs = [
    { id: 'overview', label: 'Market Overview', icon: ChartBarIcon },
    { id: 'predictions', label: 'AI Predictions', icon: CpuChipIcon },
    { id: 'portfolio', label: 'Portfolio', icon: WalletIcon },
    { id: 'alerts', label: 'Alerts', icon: BellIcon },
    { id: 'settings', label: 'Settings', icon: Cog6ToothIcon },
    ...(isAdmin ? [{ id: 'admin', label: 'Admin Panel', icon: ShieldCheckIcon }] : [])
  ]

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950 flex items-center justify-center">
        <div className="relative">
          <div className="w-20 h-20 border-4 border-blue-500/30 border-t-blue-500 rounded-full animate-spin"></div>
          <div className="absolute inset-0 flex items-center justify-center">
            <ChartBarIcon className="h-8 w-8 text-blue-500" />
          </div>
        </div>
      </div>
    )
  }

  if (!user) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950">
        <Header />
        <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="text-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              className="mb-12"
            >
              <h1 className="text-6xl font-bold bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400 bg-clip-text text-transparent mb-6">
                MarketAI Pro
              </h1>
              <p className="text-xl text-slate-300 mb-8 max-w-3xl mx-auto">
                Enterprise-grade AI-powered market analysis platform with real-time predictions, 
                sentiment analysis, and portfolio tracking for crypto, global stocks, and Indian markets.
              </p>
              <div className="flex flex-wrap justify-center gap-4 mb-12">
                <div className="bg-slate-800/50 backdrop-blur-sm rounded-xl p-6 border border-slate-700/50">
                  <CpuChipIcon className="h-8 w-8 text-blue-400 mx-auto mb-3" />
                  <h3 className="text-lg font-semibold text-white mb-2">AI Predictions</h3>
                  <p className="text-slate-400 text-sm">Advanced ML models for accurate price forecasting</p>
                </div>
                <div className="bg-slate-800/50 backdrop-blur-sm rounded-xl p-6 border border-slate-700/50">
                  <ChartBarIcon className="h-8 w-8 text-green-400 mx-auto mb-3" />
                  <h3 className="text-lg font-semibold text-white mb-2">Real-Time Data</h3>
                  <p className="text-slate-400 text-sm">Live market data from multiple exchanges</p>
                </div>
                <div className="bg-slate-800/50 backdrop-blur-sm rounded-xl p-6 border border-slate-700/50">
                  <WalletIcon className="h-8 w-8 text-purple-400 mx-auto mb-3" />
                  <h3 className="text-lg font-semibold text-white mb-2">Portfolio Tracking</h3>
                  <p className="text-slate-400 text-sm">Comprehensive portfolio management tools</p>
                </div>
              </div>
            </motion.div>
            
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="bg-slate-800/30 backdrop-blur-sm rounded-2xl p-8 border border-slate-700/50 max-w-md mx-auto"
            >
              <h2 className="text-2xl font-bold text-white mb-4">Get Started</h2>
              <p className="text-slate-300 mb-6">
                Sign in to access advanced AI market analysis, real-time predictions, and portfolio tracking.
              </p>
              <button
                onClick={() => {/* Auth modal will be triggered from header */}}
                className="w-full bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white font-semibold py-3 px-6 rounded-lg transition-all duration-200"
              >
                Sign In to Continue
              </button>
            </motion.div>
          </div>
        </main>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950">
      <Header />
      
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Navigation Tabs */}
        <div className="flex flex-wrap gap-2 mb-8 bg-slate-800/30 backdrop-blur-sm rounded-2xl p-2 border border-slate-700/50">
          {tabs.map((tab) => {
            const Icon = tab.icon
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as any)}
                className={`flex items-center space-x-2 px-4 py-3 rounded-xl font-medium transition-all duration-200 ${
                  activeTab === tab.id
                    ? 'bg-gradient-to-r from-blue-600 to-purple-600 text-white shadow-lg'
                    : 'text-slate-300 hover:bg-slate-700/50 hover:text-white'
                }`}
              >
                <Icon className="h-5 w-5" />
                <span className="hidden sm:inline">{tab.label}</span>
              </button>
            )
          })}
        </div>

        {/* Content */}
        <motion.div
          key={activeTab}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3 }}
        >
          {activeTab === 'overview' && <MarketOverview />}
          {activeTab === 'predictions' && (
            <div className="text-center py-20">
              <CpuChipIcon className="h-16 w-16 text-blue-400 mx-auto mb-4" />
              <h2 className="text-2xl font-bold text-white mb-2">AI Predictions</h2>
              <p className="text-slate-400">Advanced AI prediction models coming soon...</p>
            </div>
          )}
          {activeTab === 'portfolio' && (
            <div className="text-center py-20">
              <WalletIcon className="h-16 w-16 text-green-400 mx-auto mb-4" />
              <h2 className="text-2xl font-bold text-white mb-2">Portfolio Tracking</h2>
              <p className="text-slate-400">Portfolio management features coming soon...</p>
            </div>
          )}
          {activeTab === 'alerts' && (
            <div className="text-center py-20">
              <BellIcon className="h-16 w-16 text-yellow-400 mx-auto mb-4" />
              <h2 className="text-2xl font-bold text-white mb-2">Price Alerts</h2>
              <p className="text-slate-400">Smart alert system coming soon...</p>
            </div>
          )}
          {activeTab === 'settings' && (
            <div className="text-center py-20">
              <Cog6ToothIcon className="h-16 w-16 text-purple-400 mx-auto mb-4" />
              <h2 className="text-2xl font-bold text-white mb-2">Settings</h2>
              <p className="text-slate-400">User settings panel coming soon...</p>
            </div>
          )}
          {activeTab === 'admin' && isAdmin && (
            <div className="text-center py-20">
              <ShieldCheckIcon className="h-16 w-16 text-red-400 mx-auto mb-4" />
              <h2 className="text-2xl font-bold text-white mb-2">Admin Panel</h2>
              <p className="text-slate-400">Administrative controls coming soon...</p>
            </div>
          )}
        </motion.div>
      </main>
    </div>
  )
}