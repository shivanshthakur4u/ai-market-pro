'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { 
  TrendingUp, 
  Bell, 
  Settings, 
  User, 
  Moon, 
  Sun,
  Activity,
  BarChart3
} from 'lucide-react'

export default function Header() {
  const [isDarkMode, setIsDarkMode] = useState(true)

  return (
    <header className="bg-slate-900/95 backdrop-blur-sm border-b border-slate-800 sticky top-0 z-50">
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          <motion.div 
            className="flex items-center space-x-3"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
          >
            <div className="bg-gradient-to-r from-primary-500 to-blue-600 p-2 rounded-lg">
              <BarChart3 className="h-6 w-6 text-white" />
            </div>
            <div>
              <h1 className="text-xl font-bold text-white">MarketAI Pro</h1>
              <p className="text-sm text-slate-400">Enterprise Market Analysis</p>
            </div>
          </motion.div>

          <div className="flex items-center space-x-4">
            <motion.div
              className="bg-slate-800 px-4 py-2 rounded-lg border border-slate-700"
              whileHover={{ scale: 1.05 }}
            >
              <div className="flex items-center space-x-2">
                <Activity className="h-4 w-4 text-success-500" />
                <span className="text-sm font-medium text-white">Live</span>
              </div>
            </motion.div>

            <motion.button
              className="p-2 rounded-lg bg-slate-800 hover:bg-slate-700 transition-colors"
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.95 }}
            >
              <Bell className="h-5 w-5 text-slate-300" />
            </motion.button>

            <motion.button
              className="p-2 rounded-lg bg-slate-800 hover:bg-slate-700 transition-colors"
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setIsDarkMode(!isDarkMode)}
            >
              {isDarkMode ? (
                <Sun className="h-5 w-5 text-slate-300" />
              ) : (
                <Moon className="h-5 w-5 text-slate-300" />
              )}
            </motion.button>

            <motion.button
              className="p-2 rounded-lg bg-slate-800 hover:bg-slate-700 transition-colors"
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.95 }}
            >
              <Settings className="h-5 w-5 text-slate-300" />
            </motion.button>

            <motion.button
              className="p-2 rounded-lg bg-primary-600 hover:bg-primary-700 transition-colors"
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.95 }}
            >
              <User className="h-5 w-5 text-white" />
            </motion.button>
          </div>
        </div>
      </div>
    </header>
  )
}