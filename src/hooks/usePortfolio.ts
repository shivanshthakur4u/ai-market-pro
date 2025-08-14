'use client'

import { useState, useEffect } from 'react'
import { PortfolioHolding } from '@/types/portfolio'

export function usePortfolio() {
  const [holdings, setHoldings] = useState<PortfolioHolding[]>([])
  const [totalValue, setTotalValue] = useState(0)
  const [totalGain, setTotalGain] = useState(0)
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    // Mock portfolio data
    const mockHoldings: PortfolioHolding[] = [
      {
        id: '1',
        symbol: 'BTC',
        name: 'Bitcoin',
        quantity: 2.5,
        averagePrice: 40000,
        currentPrice: 43250,
        currentValue: 108125,
        gainLoss: 8125,
        gainLossPercentage: 8.1
      },
      {
        id: '2',
        symbol: 'ETH',
        name: 'Ethereum',
        quantity: 15,
        averagePrice: 2800,
        currentPrice: 2650,
        currentValue: 39750,
        gainLoss: -2250,
        gainLossPercentage: -5.4
      },
      {
        id: '3',
        symbol: 'AAPL',
        name: 'Apple Inc.',
        quantity: 50,
        averagePrice: 180,
        currentPrice: 195.50,
        currentValue: 9775,
        gainLoss: 775,
        gainLossPercentage: 8.6
      }
    ]

    const total = mockHoldings.reduce((sum, holding) => sum + holding.currentValue, 0)
    const gain = mockHoldings.reduce((sum, holding) => sum + holding.gainLoss, 0)

    setHoldings(mockHoldings)
    setTotalValue(total)
    setTotalGain(gain)
    setIsLoading(false)
  }, [])

  return {
    holdings,
    totalValue,
    totalGain,
    isLoading
  }
}