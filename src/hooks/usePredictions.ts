'use client'

import { useState, useEffect } from 'react'
import { Prediction } from '@/types/prediction'

export function usePredictions(market: string, timeframe: string) {
  const [predictions, setPredictions] = useState<Prediction[]>([])
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    // Mock predictions data
    const mockPredictions: Prediction[] = [
      {
        id: '1',
        symbol: 'BTC',
        name: 'Bitcoin',
        currentPrice: 43250,
        targetPrice: 45500,
        stopLoss: 41000,
        direction: 'up',
        percentage: 5.2,
        confidence: 85,
        sentiment: 0.75,
        timeframe: '1d',
        analysis: 'Strong bullish momentum with institutional buying pressure. RSI shows oversold conditions ready for reversal.',
        timestamp: '2 hours ago'
      },
      {
        id: '2',
        symbol: 'ETH',
        name: 'Ethereum',
        currentPrice: 2650,
        targetPrice: 2450,
        stopLoss: 2750,
        direction: 'down',
        percentage: -7.5,
        confidence: 72,
        sentiment: -0.32,
        timeframe: '1d',
        analysis: 'Network congestion and high gas fees creating selling pressure. Technical indicators suggest short-term correction.',
        timestamp: '1 hour ago'
      },
      {
        id: '3',
        symbol: 'AAPL',
        name: 'Apple Inc.',
        currentPrice: 195.50,
        targetPrice: 205.00,
        stopLoss: 190.00,
        direction: 'up',
        percentage: 4.9,
        confidence: 78,
        sentiment: 0.45,
        timeframe: '7d',
        analysis: 'Positive earnings expectations and strong iPhone sales data. Technical breakout above resistance level.',
        timestamp: '3 hours ago'
      }
    ]

    setPredictions(mockPredictions)
    setIsLoading(false)
  }, [market, timeframe])

  return {
    predictions,
    isLoading
  }
}