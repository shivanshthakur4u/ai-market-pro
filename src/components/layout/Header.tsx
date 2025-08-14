'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { 
  ChartBarIcon,
  BellIcon,
  Cog6ToothIcon,
  UserIcon,
  SunIcon,
  MoonIcon,
  ArrowRightOnRectangleIcon,
  ShieldCheckIcon
} from '@heroicons/react/24/outline'
import { useAuthStore } from '@/store/authStore'
import { useMarketStore } from '@/store/marketStore'
import AuthModal from '@/components/auth/AuthModal'
import { toast } from 'react-hot-toast'

export default function Header() {
  const [isDarkMode, setIsDarkMode] = useState(true)
  const [showAuthModal, setShowAuthModal] = useState(false)
  const [showUserMenu, setShowUserMenu] = useState(false)
  
  const { user, userProfile, isAdmin, signOut } = useAuthStore()
  const { selectedMarket, setSelectedMarket } = useMarketStore()

  const handleSignOut = async () => {
    try {
      await signOut()
      toast.success('Signed out successfully')
      setShowUserMenu(false)
    } catch (error) {
      toast.error('Error signing out')
    }
  }

  const marketOptions = [
    { value: 'crypto', label: 'Cryptocurrency', icon: '₿' },
    { value: 'stock', label: 'Global Stocks', icon: '📈' },
    { value: 'indian_stock', label: 'Indian Markets', icon: '🇮🇳' }
  ]

  return (
    <>
      <header className="bg-slate-900/95 backdrop-blur-xl border-b border-slate-700/50 sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            {/* Logo */}
            <motion.div 
              className="flex items-center space-x-3"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5 }}
            >
              <div className="bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 p-2 rounded-xl">
                <ChartBarIcon className="h-8 w-8 text-white" />
              </div>
              <div>
                <h1 className="text-2xl font-bold bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400 bg-clip-text text-transparent">
                  MarketAI Pro
                </h1>
                <p className="text-xs text-slate-400">Enterprise AI Analytics</p>
              </div>
            </motion.div>

            {/* Market Selector */}
            <div className="hidden md:flex items-center space-x-2">
              {marketOptions.map((option) => (
                <button
                  key={option.value}
                  onClick={() => setSelectedMarket(option.value as any)}
                  className={`px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${
                    selectedMarket === option.value
                      ? 'bg-gradient-to-r from-blue-600 to-purple-600 text-white shadow-lg'
                      : 'bg-slate-800 text-slate-300 hover:bg-slate-700 hover:text-white'
                  }`}
                >
                  <span className="mr-2">{option.icon}</span>
                  {option.label}
                </button>
              ))}
            </div>

            {/* Right Side */}
            <div className="flex items-center space-x-4">
              {/* Live Status */}
              <motion.div
                className="hidden sm:flex items-center space-x-2 bg-slate-800 px-3 py-2 rounded-lg border border-slate-700"
                animate={{ scale: [1, 1.05, 1] }}
                transition={{ duration: 2, repeat: Infinity }}
              >
                <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
                <span className="text-sm font-medium text-white">LIVE</span>
              </motion.div>

              {/* Notifications */}
              <button className="p-2 rounded-lg bg-slate-800 hover:bg-slate-700 transition-colors relative">
                <BellIcon className="h-5 w-5 text-slate-300" />
                <span className="absolute -top-1 -right-1 w-3 h-3 bg-red-500 rounded-full text-xs"></span>
              </button>

              {/* Theme Toggle */}
              <button
                onClick={() => setIsDarkMode(!isDarkMode)}
                className="p-2 rounded-lg bg-slate-800 hover:bg-slate-700 transition-colors"
              >
                {isDarkMode ? (
                  <SunIcon className="h-5 w-5 text-slate-300" />
                ) : (
                  <MoonIcon className="h-5 w-5 text-slate-300" />
                )}
              </button>

              {/* User Menu */}
              {user ? (
                <div className="relative">
                  <button
                    onClick={() => setShowUserMenu(!showUserMenu)}
                    className="flex items-center space-x-2 p-2 rounded-lg bg-slate-800 hover:bg-slate-700 transition-colors"
                  >
                    <div className="w-8 h-8 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full flex items-center justify-center">
                      <span className="text-white text-sm font-medium">
                        {userProfile?.full_name?.charAt(0) || user.email?.charAt(0)}
                      </span>
                    </div>
                    {isAdmin && <ShieldCheckIcon className="h-4 w-4 text-yellow-500" />}
                  </button>

                  {showUserMenu && (
                    <div className="absolute right-0 mt-2 w-48 bg-slate-800 rounded-lg shadow-xl border border-slate-700 py-2">
                      <div className="px-4 py-2 border-b border-slate-700">
                        <p className="text-sm font-medium text-white">{userProfile?.full_name}</p>
                        <p className="text-xs text-slate-400">{user.email}</p>
                        {isAdmin && (
                          <span className="inline-flex items-center px-2 py-1 rounded-full text-xs bg-yellow-500/20 text-yellow-400 mt-1">
                            Admin
                          </span>
                        )}
                      </div>
                      <button className="w-full text-left px-4 py-2 text-sm text-slate-300 hover:bg-slate-700 hover:text-white">
                        <Cog6ToothIcon className="h-4 w-4 inline mr-2" />
                        Settings
                      </button>
                      {isAdmin && (
                        <button className="w-full text-left px-4 py-2 text-sm text-slate-300 hover:bg-slate-700 hover:text-white">
                          <ShieldCheckIcon className="h-4 w-4 inline mr-2" />
                          Admin Panel
                        </button>
                      )}
                      <button
                        onClick={handleSignOut}
                        className="w-full text-left px-4 py-2 text-sm text-red-400 hover:bg-slate-700"
                      >
                        <ArrowRightOnRectangleIcon className="h-4 w-4 inline mr-2" />
                        Sign Out
                      </button>
                    </div>
                  )}
                </div>
              ) : (
                <button
                  onClick={() => setShowAuthModal(true)}
                  className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white px-4 py-2 rounded-lg font-medium transition-all duration-200"
                >
                  Sign In
                </button>
              )}
            </div>
          </div>
        </div>
      </header>

      <AuthModal isOpen={showAuthModal} onClose={() => setShowAuthModal(false)} />
    </>
  )
}