'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { 
  Bell, 
  Plus, 
  Edit, 
  Trash2,
  TrendingUp,
  TrendingDown,
  Mail,
  Smartphone
} from 'lucide-react'
import { useAlerts } from '@/hooks/useAlerts'

export default function AlertsPanel() {
  const [showCreateModal, setShowCreateModal] = useState(false)
  const { alerts, isLoading } = useAlerts()

  if (isLoading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-500"></div>
      </div>
    )
  }

  return (
    <div className="space-y-8">
      <motion.div
        className="bg-slate-800/50 backdrop-blur-sm rounded-xl p-6 border border-slate-700"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center space-x-3">
            <div className="bg-gradient-to-r from-yellow-500 to-orange-500 p-2 rounded-lg">
              <Bell className="h-6 w-6 text-white" />
            </div>
            <h2 className="text-xl font-bold text-white">Price Alerts</h2>
          </div>
          
          <button
            onClick={() => setShowCreateModal(true)}
            className="bg-primary-600 hover:bg-primary-700 text-white px-4 py-2 rounded-lg flex items-center space-x-2 transition-colors"
          >
            <Plus className="h-4 w-4" />
            <span>Create Alert</span>
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {alerts.map((alert, index) => (
            <motion.div
              key={index}
              className="bg-slate-900/50 rounded-xl p-6 border border-slate-700 hover:border-primary-500 transition-all"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 bg-slate-700 rounded-full flex items-center justify-center">
                    <span className="text-sm font-medium text-slate-300">
                      {alert.symbol}
                    </span>
                  </div>
                  <div>
                    <p className="font-medium text-white">{alert.name}</p>
                    <p className="text-sm text-slate-400">Current: ${alert.currentPrice}</p>
                  </div>
                </div>
                
                <div className="flex items-center space-x-2">
                  <button className="p-2 hover:bg-slate-700 rounded-lg transition-colors">
                    <Edit className="h-4 w-4 text-slate-400" />
                  </button>
                  <button className="p-2 hover:bg-slate-700 rounded-lg transition-colors">
                    <Trash2 className="h-4 w-4 text-slate-400" />
                  </button>
                </div>
              </div>

              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-sm text-slate-400">Alert Type</span>
                  <div className={`flex items-center space-x-1 ${
                    alert.type === 'above' ? 'text-success-500' : 'text-danger-500'
                  }`}>
                    {alert.type === 'above' ? (
                      <TrendingUp className="h-4 w-4" />
                    ) : (
                      <TrendingDown className="h-4 w-4" />
                    )}
                    <span className="text-sm">
                      {alert.type === 'above' ? 'Above' : 'Below'}
                    </span>
                  </div>
                </div>
                
                <div className="flex items-center justify-between">
                  <span className="text-sm text-slate-400">Target Price</span>
                  <span className="text-sm font-medium text-white">
                    ${alert.targetPrice}
                  </span>
                </div>
                
                <div className="flex items-center justify-between">
                  <span className="text-sm text-slate-400">Status</span>
                  <span className={`text-sm font-medium ${
                    alert.status === 'active' ? 'text-success-400' : 'text-slate-400'
                  }`}>
                    {alert.status}
                  </span>
                </div>
              </div>

              <div className="mt-4 p-3 bg-slate-800/50 rounded-lg">
                <div className="flex items-center space-x-4">
                  <div className="flex items-center space-x-2">
                    <Mail className="h-4 w-4 text-slate-400" />
                    <span className="text-xs text-slate-400">Email</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Smartphone className="h-4 w-4 text-slate-400" />
                    <span className="text-xs text-slate-400">Push</span>
                  </div>
                </div>
              </div>

              <div className="mt-3 text-xs text-slate-400">
                Created: {alert.createdAt}
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </div>
  )
}