'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { 
  Wallet, 
  TrendingUp, 
  TrendingDown, 
  DollarSign,
  Plus,
  Edit,
  Trash2
} from 'lucide-react'
import { usePortfolio } from '@/hooks/usePortfolio'

export default function Portfolio() {
  const [showAddModal, setShowAddModal] = useState(false)
  const { holdings, totalValue, totalGain, isLoading } = usePortfolio()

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
            <div className="bg-gradient-to-r from-green-500 to-teal-500 p-2 rounded-lg">
              <Wallet className="h-6 w-6 text-white" />
            </div>
            <h2 className="text-xl font-bold text-white">Portfolio</h2>
          </div>
          
          <button
            onClick={() => setShowAddModal(true)}
            className="bg-primary-600 hover:bg-primary-700 text-white px-4 py-2 rounded-lg flex items-center space-x-2 transition-colors"
          >
            <Plus className="h-4 w-4" />
            <span>Add Asset</span>
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <div className="bg-slate-900/50 rounded-xl p-6">
            <div className="flex items-center space-x-3 mb-2">
              <DollarSign className="h-5 w-5 text-green-500" />
              <span className="text-sm text-slate-400">Total Value</span>
            </div>
            <p className="text-2xl font-bold text-white">${totalValue.toLocaleString()}</p>
          </div>
          
          <div className="bg-slate-900/50 rounded-xl p-6">
            <div className="flex items-center space-x-3 mb-2">
              {totalGain >= 0 ? (
                <TrendingUp className="h-5 w-5 text-success-500" />
              ) : (
                <TrendingDown className="h-5 w-5 text-danger-500" />
              )}
              <span className="text-sm text-slate-400">Total Gain/Loss</span>
            </div>
            <p className={`text-2xl font-bold ${
              totalGain >= 0 ? 'text-success-500' : 'text-danger-500'
            }`}>
              ${totalGain.toLocaleString()}
            </p>
          </div>
          
          <div className="bg-slate-900/50 rounded-xl p-6">
            <div className="flex items-center space-x-3 mb-2">
              <Wallet className="h-5 w-5 text-blue-500" />
              <span className="text-sm text-slate-400">Holdings</span>
            </div>
            <p className="text-2xl font-bold text-white">{holdings.length}</p>
          </div>
        </div>

        <div className="space-y-4">
          {holdings.map((holding, index) => (
            <motion.div
              key={index}
              className="bg-slate-900/50 rounded-xl p-6 border border-slate-700 hover:border-primary-500 transition-all"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-4">
                  <div className="w-12 h-12 bg-slate-700 rounded-full flex items-center justify-center">
                    <span className="text-sm font-medium text-slate-300">
                      {holding.symbol}
                    </span>
                  </div>
                  <div>
                    <p className="font-medium text-white">{holding.name}</p>
                    <p className="text-sm text-slate-400">
                      {holding.quantity} {holding.symbol}
                    </p>
                  </div>
                </div>
                
                <div className="text-right">
                  <p className="font-medium text-white">
                    ${holding.currentValue.toLocaleString()}
                  </p>
                  <div className={`flex items-center space-x-1 ${
                    holding.gainLoss >= 0 ? 'text-success-500' : 'text-danger-500'
                  }`}>
                    {holding.gainLoss >= 0 ? (
                      <TrendingUp className="h-4 w-4" />
                    ) : (
                      <TrendingDown className="h-4 w-4" />
                    )}
                    <span className="text-sm">
                      ${Math.abs(holding.gainLoss).toLocaleString()}
                    </span>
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
            </motion.div>
          ))}
        </div>
      </motion.div>
    </div>
  )
}