'use client'

import { useMarketData } from '@/hooks/useMarketData'
import { motion } from 'framer-motion'
import { 
  TrendingUp, 
  TrendingDown, 
  DollarSign, 
  Bitcoin,
  Building,
  Globe
} from 'lucide-react'
import PriceChart from './PriceChart'

export default function MarketOverview() {
  const { cryptoData, stockData, indianStockData, isLoading } = useMarketData()

  const marketSections = [
    {
      title: 'Cryptocurrency',
      icon: <Bitcoin className="h-6 w-6" />,
      data: cryptoData,
      color: 'from-orange-500 to-yellow-500'
    },
    {
      title: 'Global Stocks',
      icon: <Globe className="h-6 w-6" />,
      data: stockData,
      color: 'from-blue-500 to-cyan-500'
    },
    {
      title: 'Indian Markets',
      icon: <Building className="h-6 w-6" />,
      data: indianStockData,
      color: 'from-green-500 to-teal-500'
    }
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
        className="grid grid-cols-1 md:grid-cols-3 gap-6"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        {marketSections.map((section, index) => (
          <motion.div
            key={section.title}
            className="bg-slate-800/50 backdrop-blur-sm rounded-xl p-6 border border-slate-700"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
          >
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center space-x-3">
                <div className={`bg-gradient-to-r ${section.color} p-2 rounded-lg`}>
                  {section.icon}
                </div>
                <h3 className="text-lg font-semibold text-white">{section.title}</h3>
              </div>
            </div>
            
            <div className="space-y-3">
              {section.data.slice(0, 3).map((item, idx) => (
                <div key={idx} className="flex items-center justify-between p-3 bg-slate-900/50 rounded-lg">
                  <div className="flex items-center space-x-3">
                    <div className="w-8 h-8 bg-slate-700 rounded-full flex items-center justify-center">
                      <span className="text-xs font-medium text-slate-300">
                        {item.symbol?.charAt(0) || item.name?.charAt(0)}
                      </span>
                    </div>
                    <div>
                      <p className="text-sm font-medium text-white">{item.name}</p>
                      <p className="text-xs text-slate-400">{item.symbol}</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="text-sm font-medium text-white">
                      ${item.price?.toLocaleString() || 'N/A'}
                    </p>
                    <div className={`flex items-center space-x-1 ${
                      item.change && item.change > 0 ? 'text-success-500' : 'text-danger-500'
                    }`}>
                      {item.change && item.change > 0 ? (
                        <TrendingUp className="h-3 w-3" />
                      ) : (
                        <TrendingDown className="h-3 w-3" />
                      )}
                      <span className="text-xs">
                        {item.change ? `${item.change.toFixed(2)}%` : 'N/A'}
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        ))}
      </motion.div>

      <motion.div
        className="bg-slate-800/50 backdrop-blur-sm rounded-xl p-6 border border-slate-700"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.3 }}
      >
        <h3 className="text-lg font-semibold text-white mb-4">Market Trends</h3>
        <PriceChart />
      </motion.div>
    </div>
  )
}