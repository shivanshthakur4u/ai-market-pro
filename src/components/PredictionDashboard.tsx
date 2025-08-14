'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { 
  Brain, 
  TrendingUp, 
  TrendingDown, 
  Target, 
  Shield,
  Zap,
  Clock,
  AlertTriangle
} from 'lucide-react'
import { usePredictions } from '@/hooks/usePredictions'

export default function PredictionDashboard() {
  const [selectedTimeframe, setSelectedTimeframe] = useState('1d')
  const [selectedMarket, setSelectedMarket] = useState('crypto')
  const { predictions, isLoading } = usePredictions(selectedMarket, selectedTimeframe)

  const timeframes = [
    { value: '1d', label: '1 Day' },
    { value: '3d', label: '3 Days' },
    { value: '7d', label: '7 Days' },
    { value: '14d', label: '14 Days' }
  ]

  const markets = [
    { value: 'crypto', label: 'Crypto' },
    { value: 'stocks', label: 'Global Stocks' },
    { value: 'indian', label: 'Indian Markets' }
  ]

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
            <div className="bg-gradient-to-r from-purple-500 to-pink-500 p-2 rounded-lg">
              <Brain className="h-6 w-6 text-white" />
            </div>
            <h2 className="text-xl font-bold text-white">AI Predictions</h2>
          </div>
          
          <div className="flex items-center space-x-4">
            <select
              value={selectedMarket}
              onChange={(e) => setSelectedMarket(e.target.value)}
              className="bg-slate-700 text-white rounded-lg px-4 py-2 border border-slate-600 focus:border-primary-500"
            >
              {markets.map(market => (
                <option key={market.value} value={market.value}>
                  {market.label}
                </option>
              ))}
            </select>
            
            <select
              value={selectedTimeframe}
              onChange={(e) => setSelectedTimeframe(e.target.value)}
              className="bg-slate-700 text-white rounded-lg px-4 py-2 border border-slate-600 focus:border-primary-500"
            >
              {timeframes.map(tf => (
                <option key={tf.value} value={tf.value}>
                  {tf.label}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {predictions.map((prediction, index) => (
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
                      {prediction.symbol}
                    </span>
                  </div>
                  <div>
                    <p className="font-medium text-white">{prediction.name}</p>
                    <p className="text-sm text-slate-400">${prediction.currentPrice}</p>
                  </div>
                </div>
                <div className={`flex items-center space-x-1 ${
                  prediction.direction === 'up' ? 'text-success-500' : 'text-danger-500'
                }`}>
                  {prediction.direction === 'up' ? (
                    <TrendingUp className="h-5 w-5" />
                  ) : (
                    <TrendingDown className="h-5 w-5" />
                  )}
                  <span className="font-medium">{prediction.percentage}%</span>
                </div>
              </div>

              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-sm text-slate-400">Target Price</span>
                  <span className="text-sm font-medium text-white">
                    ${prediction.targetPrice}
                  </span>
                </div>
                
                <div className="flex items-center justify-between">
                  <span className="text-sm text-slate-400">Stop Loss</span>
                  <span className="text-sm font-medium text-danger-400">
                    ${prediction.stopLoss}
                  </span>
                </div>
                
                <div className="flex items-center justify-between">
                  <span className="text-sm text-slate-400">Confidence</span>
                  <span className="text-sm font-medium text-primary-400">
                    {prediction.confidence}%
                  </span>
                </div>
                
                <div className="flex items-center justify-between">
                  <span className="text-sm text-slate-400">Sentiment</span>
                  <span className={`text-sm font-medium ${
                    prediction.sentiment > 0 ? 'text-success-400' : 'text-danger-400'
                  }`}>
                    {prediction.sentiment > 0 ? 'Bullish' : 'Bearish'}
                  </span>
                </div>
              </div>

              <div className="mt-4 p-3 bg-slate-800/50 rounded-lg">
                <div className="flex items-center space-x-2 mb-2">
                  <Zap className="h-4 w-4 text-yellow-500" />
                  <span className="text-sm font-medium text-white">AI Analysis</span>
                </div>
                <p className="text-xs text-slate-400">{prediction.analysis}</p>
              </div>

              <div className="mt-4 flex items-center space-x-2">
                <Clock className="h-4 w-4 text-slate-400" />
                <span className="text-xs text-slate-400">
                  Generated {prediction.timestamp}
                </span>
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </div>
  )
}