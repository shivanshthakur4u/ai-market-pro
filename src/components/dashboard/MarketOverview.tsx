'use client'

import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { 
  ArrowUpIcon, 
  ArrowDownIcon,
  ChartBarIcon,
  CurrencyDollarIcon,
  ArrowTrendingUpIcon,
  ArrowTrendingDownIcon
} from '@heroicons/react/24/outline'
import { useMarketStore } from '@/store/marketStore'
import { useAuthStore } from '@/store/authStore'
import PriceChart from './PriceChart'
import SentimentAnalysis from './SentimentAnalysis'

export default function MarketOverview() {
  const { marketData, selectedMarket, isLoading, fetchMarketData, subscribeToRealTimeUpdates } = useMarketStore()
  const { user } = useAuthStore()
  const [selectedAsset, setSelectedAsset] = useState<string | null>(null)

  useEffect(() => {
    fetchMarketData()
    const unsubscribe = subscribeToRealTimeUpdates()
    return unsubscribe
  }, [selectedMarket])

  const topGainers = marketData
    .filter(item => item.price_change_percentage_24h > 0)
    .sort((a, b) => b.price_change_percentage_24h - a.price_change_percentage_24h)
    .slice(0, 5)

  const topLosers = marketData
    .filter(item => item.price_change_percentage_24h < 0)
    .sort((a, b) => a.price_change_percentage_24h - b.price_change_percentage_24h)
    .slice(0, 5)

  const marketStats = {
    totalMarketCap: marketData.reduce((sum, item) => sum + item.market_cap, 0),
    totalVolume: marketData.reduce((sum, item) => sum + item.volume_24h, 0),
    avgSentiment: marketData.reduce((sum, item) => sum + item.sentiment_score, 0) / marketData.length || 0,
    gainersCount: marketData.filter(item => item.price_change_percentage_24h > 0).length
  }

  if (isLoading) {
    return (
      <div className="flex items-center justify-center h-96">
        <div className="relative">
          <div className="w-16 h-16 border-4 border-blue-500/30 border-t-blue-500 rounded-full animate-spin"></div>
          <div className="absolute inset-0 flex items-center justify-center">
            <ChartBarIcon className="h-6 w-6 text-blue-500" />
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="space-y-8">
      {/* Market Stats */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <motion.div
          className="bg-gradient-to-br from-slate-800 to-slate-900 rounded-2xl p-6 border border-slate-700/50"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <div className="flex items-center justify-between">
            <div>
              <p className="text-slate-400 text-sm font-medium">Market Cap</p>
              <p className="text-2xl font-bold text-white">
                ${(marketStats.totalMarketCap / 1e12).toFixed(2)}T
              </p>
            </div>
            <div className="bg-blue-500/20 p-3 rounded-xl">
              <CurrencyDollarIcon className="h-6 w-6 text-blue-400" />
            </div>
          </div>
        </motion.div>

        <motion.div
          className="bg-gradient-to-br from-slate-800 to-slate-900 rounded-2xl p-6 border border-slate-700/50"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
        >
          <div className="flex items-center justify-between">
            <div>
              <p className="text-slate-400 text-sm font-medium">24h Volume</p>
              <p className="text-2xl font-bold text-white">
                ${(marketStats.totalVolume / 1e9).toFixed(2)}B
              </p>
            </div>
            <div className="bg-green-500/20 p-3 rounded-xl">
              <ChartBarIcon className="h-6 w-6 text-green-400" />
            </div>
          </div>
        </motion.div>

        <motion.div
          className="bg-gradient-to-br from-slate-800 to-slate-900 rounded-2xl p-6 border border-slate-700/50"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
        >
          <div className="flex items-center justify-between">
            <div>
              <p className="text-slate-400 text-sm font-medium">Avg Sentiment</p>
              <p className="text-2xl font-bold text-white">
                {(marketStats.avgSentiment * 100).toFixed(1)}%
              </p>
            </div>
            <div className={`p-3 rounded-xl ${
              marketStats.avgSentiment > 0.5 ? 'bg-green-500/20' : 'bg-red-500/20'
            }`}>
              {marketStats.avgSentiment > 0.5 ? (
                <ArrowTrendingUpIcon className="h-6 w-6 text-green-400" />
              ) : (
                <ArrowTrendingDownIcon className="h-6 w-6 text-red-400" />
              )}
            </div>
          </div>
        </motion.div>

        <motion.div
          className="bg-gradient-to-br from-slate-800 to-slate-900 rounded-2xl p-6 border border-slate-700/50"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.3 }}
        >
          <div className="flex items-center justify-between">
            <div>
              <p className="text-slate-400 text-sm font-medium">Gainers</p>
              <p className="text-2xl font-bold text-white">
                {marketStats.gainersCount}/{marketData.length}
              </p>
            </div>
            <div className="bg-purple-500/20 p-3 rounded-xl">
              <ArrowUpIcon className="h-6 w-6 text-purple-400" />
            </div>
          </div>
        </motion.div>
      </div>

      {/* Main Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Market Data Table */}
        <div className="lg:col-span-2">
          <motion.div
            className="bg-gradient-to-br from-slate-800 to-slate-900 rounded-2xl border border-slate-700/50 overflow-hidden"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.4 }}
          >
            <div className="p-6 border-b border-slate-700/50">
              <h3 className="text-xl font-bold text-white">Market Data</h3>
              <p className="text-slate-400 text-sm">Real-time prices and analytics</p>
            </div>
            
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-slate-800/50">
                  <tr>
                    <th className="text-left p-4 text-slate-400 font-medium">Asset</th>
                    <th className="text-right p-4 text-slate-400 font-medium">Price</th>
                    <th className="text-right p-4 text-slate-400 font-medium">24h Change</th>
                    <th className="text-right p-4 text-slate-400 font-medium">Volume</th>
                    <th className="text-right p-4 text-slate-400 font-medium">Sentiment</th>
                  </tr>
                </thead>
                <tbody>
                  {marketData.slice(0, 10).map((asset, index) => (
                    <motion.tr
                      key={asset.id}
                      className="border-b border-slate-700/30 hover:bg-slate-800/30 cursor-pointer transition-colors"
                      onClick={() => setSelectedAsset(asset.symbol)}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.3, delay: index * 0.05 }}
                    >
                      <td className="p-4">
                        <div className="flex items-center space-x-3">
                          <div className="w-10 h-10 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full flex items-center justify-center">
                            <span className="text-white font-bold text-sm">
                              {asset.symbol.charAt(0)}
                            </span>
                          </div>
                          <div>
                            <p className="font-medium text-white">{asset.symbol}</p>
                            <p className="text-xs text-slate-400">
                              {selectedMarket === 'crypto' ? 'Cryptocurrency' : 
                               selectedMarket === 'stock' ? 'Global Stock' : 'Indian Stock'}
                            </p>
                          </div>
                        </div>
                      </td>
                      <td className="p-4 text-right">
                        <p className="font-medium text-white">
                          ${asset.current_price.toLocaleString()}
                        </p>
                      </td>
                      <td className="p-4 text-right">
                        <div className={`flex items-center justify-end space-x-1 ${
                          asset.price_change_percentage_24h >= 0 ? 'text-green-400' : 'text-red-400'
                        }`}>
                          {asset.price_change_percentage_24h >= 0 ? (
                            <ArrowUpIcon className="h-4 w-4" />
                          ) : (
                            <ArrowDownIcon className="h-4 w-4" />
                          )}
                          <span className="font-medium">
                            {Math.abs(asset.price_change_percentage_24h).toFixed(2)}%
                          </span>
                        </div>
                      </td>
                      <td className="p-4 text-right">
                        <p className="text-slate-300">
                          ${(asset.volume_24h / 1e6).toFixed(2)}M
                        </p>
                      </td>
                      <td className="p-4 text-right">
                        <div className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium ${
                          asset.sentiment_score > 0.6 ? 'bg-green-500/20 text-green-400' :
                          asset.sentiment_score > 0.4 ? 'bg-yellow-500/20 text-yellow-400' :
                          'bg-red-500/20 text-red-400'
                        }`}>
                          {(asset.sentiment_score * 100).toFixed(0)}%
                        </div>
                      </td>
                    </motion.tr>
                  ))}
                </tbody>
              </table>
            </div>
          </motion.div>
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          {/* Top Gainers */}
          <motion.div
            className="bg-gradient-to-br from-slate-800 to-slate-900 rounded-2xl p-6 border border-slate-700/50"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.5 }}
          >
            <h4 className="text-lg font-bold text-white mb-4 flex items-center">
              <ArrowTrendingUpIcon className="h-5 w-5 text-green-400 mr-2" />
              Top Gainers
            </h4>
            <div className="space-y-3">
              {topGainers.map((asset, index) => (
                <div key={asset.id} className="flex items-center justify-between">
                  <div className="flex items-center space-x-2">
                    <div className="w-6 h-6 bg-green-500/20 rounded-full flex items-center justify-center">
                      <span className="text-green-400 text-xs font-bold">
                        {asset.symbol.charAt(0)}
                      </span>
                    </div>
                    <span className="text-white text-sm font-medium">{asset.symbol}</span>
                  </div>
                  <span className="text-green-400 text-sm font-bold">
                    +{asset.price_change_percentage_24h.toFixed(2)}%
                  </span>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Top Losers */}
          <motion.div
            className="bg-gradient-to-br from-slate-800 to-slate-900 rounded-2xl p-6 border border-slate-700/50"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.6 }}
          >
            <h4 className="text-lg font-bold text-white mb-4 flex items-center">
              <ArrowTrendingDownIcon className="h-5 w-5 text-red-400 mr-2" />
              Top Losers
            </h4>
            <div className="space-y-3">
              {topLosers.map((asset, index) => (
                <div key={asset.id} className="flex items-center justify-between">
                  <div className="flex items-center space-x-2">
                    <div className="w-6 h-6 bg-red-500/20 rounded-full flex items-center justify-center">
                      <span className="text-red-400 text-xs font-bold">
                        {asset.symbol.charAt(0)}
                      </span>
                    </div>
                    <span className="text-white text-sm font-medium">{asset.symbol}</span>
                  </div>
                  <span className="text-red-400 text-sm font-bold">
                    {asset.price_change_percentage_24h.toFixed(2)}%
                  </span>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>

      {/* Chart and Sentiment Analysis */}
      {selectedAsset && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <PriceChart symbol={selectedAsset} />
          <SentimentAnalysis symbol={selectedAsset} />
        </div>
      )}
    </div>
  )
}