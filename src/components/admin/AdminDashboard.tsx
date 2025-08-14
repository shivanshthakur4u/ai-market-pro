'use client'

import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { 
  ChartBarIcon,
  UsersIcon,
  CpuChipIcon,
  ExclamationTriangleIcon,
  CheckCircleIcon,
  XCircleIcon,
  ArrowTrendingUpIcon,
  ArrowTrendingDownIcon
} from '@heroicons/react/24/outline'
import { supabase } from '@/lib/supabase'
import { useAuthStore } from '@/store/authStore'

export default function AdminDashboard() {
  const { user, isAdmin } = useAuthStore()
  const [stats, setStats] = useState({
    totalUsers: 0,
    activePredictions: 0,
    totalPredictions: 0,
    averageAccuracy: 0,
    activeAlerts: 0,
    totalPortfolios: 0
  })
  const [recentPredictions, setRecentPredictions] = useState([])
  const [modelPerformance, setModelPerformance] = useState([])
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    if (isAdmin) {
      fetchAdminData()
    }
  }, [isAdmin])

  const fetchAdminData = async () => {
    try {
      setIsLoading(true)

      // Fetch statistics
      const [
        usersResult,
        predictionsResult,
        alertsResult,
        portfoliosResult,
        performanceResult
      ] = await Promise.all([
        supabase.from('users').select('id', { count: 'exact' }),
        supabase.from('predictions').select('*'),
        supabase.from('alerts').select('id', { count: 'exact' }).eq('is_active', true),
        supabase.from('portfolios').select('id', { count: 'exact' }),
        supabase.from('model_performance').select('*').order('created_at', { ascending: false }).limit(10)
      ])

      const predictions = predictionsResult.data || []
      const activePredictions = predictions.filter(p => p.status === 'active').length
      const completedPredictions = predictions.filter(p => p.status === 'completed')
      const averageAccuracy = completedPredictions.length > 0 
        ? completedPredictions.reduce((sum, p) => sum + (p.accuracy || 0), 0) / completedPredictions.length
        : 0

      setStats({
        totalUsers: usersResult.count || 0,
        activePredictions,
        totalPredictions: predictions.length,
        averageAccuracy,
        activeAlerts: alertsResult.count || 0,
        totalPortfolios: portfoliosResult.count || 0
      })

      setRecentPredictions(predictions.slice(0, 10))
      setModelPerformance(performanceResult.data || [])
    } catch (error) {
      console.error('Error fetching admin data:', error)
    } finally {
      setIsLoading(false)
    }
  }

  if (!isAdmin) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950 flex items-center justify-center">
        <div className="text-center">
          <ExclamationTriangleIcon className="h-16 w-16 text-red-400 mx-auto mb-4" />
          <h1 className="text-2xl font-bold text-white mb-2">Access Denied</h1>
          <p className="text-slate-400">You don't have permission to access the admin panel.</p>
        </div>
      </div>
    )
  }

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950 flex items-center justify-center">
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
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950 p-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <motion.div
          className="mb-8"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <h1 className="text-4xl font-bold bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400 bg-clip-text text-transparent mb-2">
            Admin Dashboard
          </h1>
          <p className="text-slate-400">Monitor system performance and manage AI predictions</p>
        </motion.div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
          {[
            {
              title: 'Total Users',
              value: stats.totalUsers,
              icon: UsersIcon,
              color: 'from-blue-500 to-cyan-500'
            },
            {
              title: 'Active Predictions',
              value: stats.activePredictions,
              icon: CpuChipIcon,
              color: 'from-purple-500 to-pink-500'
            },
            {
              title: 'Model Accuracy',
              value: `${stats.averageAccuracy.toFixed(1)}%`,
              icon: ChartBarIcon,
              color: 'from-green-500 to-teal-500'
            },
            {
              title: 'Total Predictions',
              value: stats.totalPredictions,
              icon: ArrowTrendingUpIcon,
              color: 'from-orange-500 to-red-500'
            },
            {
              title: 'Active Alerts',
              value: stats.activeAlerts,
              icon: ExclamationTriangleIcon,
              color: 'from-yellow-500 to-orange-500'
            },
            {
              title: 'Total Portfolios',
              value: stats.totalPortfolios,
              icon: ChartBarIcon,
              color: 'from-indigo-500 to-purple-500'
            }
          ].map((stat, index) => (
            <motion.div
              key={stat.title}
              className="bg-gradient-to-br from-slate-800 to-slate-900 rounded-2xl p-6 border border-slate-700/50"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-slate-400 text-sm font-medium">{stat.title}</p>
                  <p className="text-3xl font-bold text-white mt-1">{stat.value}</p>
                </div>
                <div className={`bg-gradient-to-r ${stat.color} p-3 rounded-xl bg-opacity-20`}>
                  <stat.icon className="h-8 w-8 text-white" />
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Recent Predictions */}
        <motion.div
          className="bg-gradient-to-br from-slate-800 to-slate-900 rounded-2xl border border-slate-700/50 overflow-hidden mb-8"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.6 }}
        >
          <div className="p-6 border-b border-slate-700/50">
            <h3 className="text-xl font-bold text-white">Recent Predictions</h3>
            <p className="text-slate-400 text-sm">Latest AI predictions and their performance</p>
          </div>
          
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-slate-800/50">
                <tr>
                  <th className="text-left p-4 text-slate-400 font-medium">Symbol</th>
                  <th className="text-left p-4 text-slate-400 font-medium">Type</th>
                  <th className="text-right p-4 text-slate-400 font-medium">Current</th>
                  <th className="text-right p-4 text-slate-400 font-medium">Predicted</th>
                  <th className="text-right p-4 text-slate-400 font-medium">Confidence</th>
                  <th className="text-center p-4 text-slate-400 font-medium">Status</th>
                  <th className="text-right p-4 text-slate-400 font-medium">Accuracy</th>
                </tr>
              </thead>
              <tbody>
                {recentPredictions.map((prediction: any, index) => (
                  <tr key={prediction.id} className="border-b border-slate-700/30 hover:bg-slate-800/30">
                    <td className="p-4">
                      <div className="flex items-center space-x-3">
                        <div className="w-8 h-8 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full flex items-center justify-center">
                          <span className="text-white font-bold text-xs">
                            {prediction.symbol.charAt(0)}
                          </span>
                        </div>
                        <span className="font-medium text-white">{prediction.symbol}</span>
                      </div>
                    </td>
                    <td className="p-4">
                      <div className={`flex items-center space-x-1 ${
                        prediction.prediction_type === 'bullish' ? 'text-green-400' : 'text-red-400'
                      }`}>
                        {prediction.prediction_type === 'bullish' ? (
                          <ArrowTrendingUpIcon className="h-4 w-4" />
                        ) : (
                          <ArrowTrendingDownIcon className="h-4 w-4" />
                        )}
                        <span className="text-sm font-medium capitalize">
                          {prediction.prediction_type}
                        </span>
                      </div>
                    </td>
                    <td className="p-4 text-right text-white">
                      ${prediction.current_price.toLocaleString()}
                    </td>
                    <td className="p-4 text-right text-white">
                      ${prediction.predicted_price.toLocaleString()}
                    </td>
                    <td className="p-4 text-right">
                      <span className="text-blue-400 font-medium">
                        {prediction.confidence_score}%
                      </span>
                    </td>
                    <td className="p-4 text-center">
                      <span className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium ${
                        prediction.status === 'active' ? 'bg-blue-500/20 text-blue-400' :
                        prediction.status === 'completed' ? 'bg-green-500/20 text-green-400' :
                        'bg-gray-500/20 text-gray-400'
                      }`}>
                        {prediction.status === 'active' && <div className="w-2 h-2 bg-blue-400 rounded-full mr-1 animate-pulse" />}
                        {prediction.status === 'completed' && <CheckCircleIcon className="w-3 h-3 mr-1" />}
                        {prediction.status === 'expired' && <XCircleIcon className="w-3 h-3 mr-1" />}
                        {prediction.status}
                      </span>
                    </td>
                    <td className="p-4 text-right">
                      {prediction.accuracy !== null ? (
                        <span className={`font-medium ${
                          prediction.accuracy > 70 ? 'text-green-400' :
                          prediction.accuracy > 50 ? 'text-yellow-400' : 'text-red-400'
                        }`}>
                          {prediction.accuracy}%
                        </span>
                      ) : (
                        <span className="text-slate-400">-</span>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </motion.div>

        {/* Model Performance */}
        <motion.div
          className="bg-gradient-to-br from-slate-800 to-slate-900 rounded-2xl border border-slate-700/50 overflow-hidden"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.8 }}
        >
          <div className="p-6 border-b border-slate-700/50">
            <h3 className="text-xl font-bold text-white">Model Performance</h3>
            <p className="text-slate-400 text-sm">AI model accuracy by symbol and market type</p>
          </div>
          
          <div className="p-6">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {modelPerformance.map((performance: any, index) => (
                <div key={index} className="bg-slate-800/50 rounded-lg p-4">
                  <div className="flex items-center justify-between mb-2">
                    <span className="font-medium text-white">{performance.symbol}</span>
                    <span className="text-xs text-slate-400 capitalize">
                      {performance.market_type.replace('_', ' ')}
                    </span>
                  </div>
                  <div className="space-y-2">
                    <div className="flex justify-between text-sm">
                      <span className="text-slate-400">Accuracy:</span>
                      <span className={`font-medium ${
                        performance.accuracy_score > 70 ? 'text-green-400' :
                        performance.accuracy_score > 50 ? 'text-yellow-400' : 'text-red-400'
                      }`}>
                        {performance.accuracy_score.toFixed(1)}%
                      </span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-slate-400">Predictions:</span>
                      <span className="text-white">{performance.total_predictions}</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-slate-400">Model:</span>
                      <span className="text-blue-400">{performance.model_version}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  )
}