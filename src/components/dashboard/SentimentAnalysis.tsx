'use client'

import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { 
  ChatBubbleLeftRightIcon,
  NewspaperIcon,
  HashtagIcon,
  FaceSmileIcon,
  FaceFrownIcon
} from '@heroicons/react/24/outline'

interface SentimentAnalysisProps {
  symbol: string
}

interface SentimentData {
  overall: number
  twitter: number
  reddit: number
  news: number
  sources: {
    type: 'twitter' | 'reddit' | 'news'
    content: string
    sentiment: number
    timestamp: string
    author: string
  }[]
}

export default function SentimentAnalysis({ symbol }: SentimentAnalysisProps) {
  const [sentimentData, setSentimentData] = useState<SentimentData | null>(null)
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    // Simulate fetching real sentiment data
    const generateMockSentimentData = (): SentimentData => {
      const sources = [
        {
          type: 'twitter' as const,
          content: `${symbol} showing strong bullish momentum! 🚀 Technical indicators looking very positive for the next few days.`,
          sentiment: 0.85,
          timestamp: '2 hours ago',
          author: '@CryptoAnalyst'
        },
        {
          type: 'reddit' as const,
          content: `Just analyzed ${symbol} fundamentals and I'm impressed. Strong team, solid roadmap, and growing adoption.`,
          sentiment: 0.72,
          timestamp: '4 hours ago',
          author: 'u/InvestorPro'
        },
        {
          type: 'news' as const,
          content: `${symbol} announces major partnership with leading financial institution, expected to drive significant growth.`,
          sentiment: 0.91,
          timestamp: '6 hours ago',
          author: 'Financial Times'
        },
        {
          type: 'twitter' as const,
          content: `Concerned about ${symbol} recent price action. Market volatility is high and technical support levels are being tested.`,
          sentiment: 0.25,
          timestamp: '8 hours ago',
          author: '@MarketWatch'
        },
        {
          type: 'reddit' as const,
          content: `${symbol} community is growing rapidly! Active development and strong community engagement.`,
          sentiment: 0.78,
          timestamp: '12 hours ago',
          author: 'u/CommunityMod'
        }
      ]

      const overall = sources.reduce((sum, source) => sum + source.sentiment, 0) / sources.length
      const twitter = sources.filter(s => s.type === 'twitter').reduce((sum, s) => sum + s.sentiment, 0) / sources.filter(s => s.type === 'twitter').length
      const reddit = sources.filter(s => s.type === 'reddit').reduce((sum, s) => sum + s.sentiment, 0) / sources.filter(s => s.type === 'reddit').length
      const news = sources.filter(s => s.type === 'news').reduce((sum, s) => sum + s.sentiment, 0) / sources.filter(s => s.type === 'news').length

      return {
        overall,
        twitter,
        reddit,
        news,
        sources
      }
    }

    setIsLoading(true)
    setTimeout(() => {
      setSentimentData(generateMockSentimentData())
      setIsLoading(false)
    }, 1000)
  }, [symbol])

  const getSentimentColor = (sentiment: number) => {
    if (sentiment > 0.6) return 'text-green-400'
    if (sentiment > 0.4) return 'text-yellow-400'
    return 'text-red-400'
  }

  const getSentimentBg = (sentiment: number) => {
    if (sentiment > 0.6) return 'bg-green-500/20'
    if (sentiment > 0.4) return 'bg-yellow-500/20'
    return 'bg-red-500/20'
  }

  const getSentimentLabel = (sentiment: number) => {
    if (sentiment > 0.7) return 'Very Bullish'
    if (sentiment > 0.6) return 'Bullish'
    if (sentiment > 0.4) return 'Neutral'
    if (sentiment > 0.3) return 'Bearish'
    return 'Very Bearish'
  }

  if (isLoading) {
    return (
      <motion.div
        className="bg-gradient-to-br from-slate-800 to-slate-900 rounded-2xl p-6 border border-slate-700/50 h-96 flex items-center justify-center"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <div className="animate-pulse text-slate-400">Analyzing sentiment...</div>
      </motion.div>
    )
  }

  if (!sentimentData) return null

  return (
    <motion.div
      className="bg-gradient-to-br from-slate-800 to-slate-900 rounded-2xl border border-slate-700/50 overflow-hidden"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
    >
      <div className="p-6 border-b border-slate-700/50">
        <h3 className="text-xl font-bold text-white">{symbol} Sentiment Analysis</h3>
        <p className="text-slate-400 text-sm">AI-powered sentiment from social media and news</p>
      </div>

      <div className="p-6 space-y-6">
        {/* Overall Sentiment */}
        <div className="text-center">
          <div className={`inline-flex items-center space-x-2 px-4 py-2 rounded-full ${getSentimentBg(sentimentData.overall)}`}>
            {sentimentData.overall > 0.5 ? (
              <FaceSmileIcon className="h-5 w-5 text-green-400" />
            ) : (
              <FaceFrownIcon className="h-5 w-5 text-red-400" />
            )}
            <span className={`font-bold ${getSentimentColor(sentimentData.overall)}`}>
              {getSentimentLabel(sentimentData.overall)}
            </span>
          </div>
          <p className="text-3xl font-bold text-white mt-2">
            {(sentimentData.overall * 100).toFixed(1)}%
          </p>
          <p className="text-slate-400 text-sm">Overall Sentiment Score</p>
        </div>

        {/* Sentiment Breakdown */}
        <div className="grid grid-cols-3 gap-4">
          <div className="text-center">
            <div className="bg-blue-500/20 p-3 rounded-xl mb-2 mx-auto w-fit">
              <HashtagIcon className="h-6 w-6 text-blue-400" />
            </div>
            <p className="text-sm text-slate-400">Twitter</p>
            <p className={`font-bold ${getSentimentColor(sentimentData.twitter)}`}>
              {(sentimentData.twitter * 100).toFixed(0)}%
            </p>
          </div>
          <div className="text-center">
            <div className="bg-orange-500/20 p-3 rounded-xl mb-2 mx-auto w-fit">
              <ChatBubbleLeftRightIcon className="h-6 w-6 text-orange-400" />
            </div>
            <p className="text-sm text-slate-400">Reddit</p>
            <p className={`font-bold ${getSentimentColor(sentimentData.reddit)}`}>
              {(sentimentData.reddit * 100).toFixed(0)}%
            </p>
          </div>
          <div className="text-center">
            <div className="bg-purple-500/20 p-3 rounded-xl mb-2 mx-auto w-fit">
              <NewspaperIcon className="h-6 w-6 text-purple-400" />
            </div>
            <p className="text-sm text-slate-400">News</p>
            <p className={`font-bold ${getSentimentColor(sentimentData.news)}`}>
              {(sentimentData.news * 100).toFixed(0)}%
            </p>
          </div>
        </div>

        {/* Recent Sources */}
        <div>
          <h4 className="text-lg font-bold text-white mb-4">Recent Mentions</h4>
          <div className="space-y-3 max-h-64 overflow-y-auto">
            {sentimentData.sources.map((source, index) => (
              <motion.div
                key={index}
                className="bg-slate-800/50 rounded-lg p-4"
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.3, delay: index * 0.1 }}
              >
                <div className="flex items-start justify-between mb-2">
                  <div className="flex items-center space-x-2">
                    {source.type === 'twitter' && <HashtagIcon className="h-4 w-4 text-blue-400" />}
                    {source.type === 'reddit' && <ChatBubbleLeftRightIcon className="h-4 w-4 text-orange-400" />}
                    {source.type === 'news' && <NewspaperIcon className="h-4 w-4 text-purple-400" />}
                    <span className="text-sm font-medium text-slate-300">{source.author}</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <span className={`text-xs px-2 py-1 rounded-full ${getSentimentBg(source.sentiment)} ${getSentimentColor(source.sentiment)}`}>
                      {(source.sentiment * 100).toFixed(0)}%
                    </span>
                    <span className="text-xs text-slate-400">{source.timestamp}</span>
                  </div>
                </div>
                <p className="text-sm text-slate-300 leading-relaxed">{source.content}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </motion.div>
  )
}