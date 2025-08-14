'use client'

import { createContext, useContext, useEffect, useState } from 'react'
import { MarketData } from '@/types/market'

interface MarketContextType {
  marketData: MarketData[]
  isLoading: boolean
  error: string | null
  updateMarketData: (data: MarketData[]) => void
}

const MarketContext = createContext<MarketContextType | undefined>(undefined)

export function MarketProvider({ children }: { children: React.ReactNode }) {
  const [marketData, setMarketData] = useState<MarketData[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  const updateMarketData = (data: MarketData[]) => {
    setMarketData(data)
    setIsLoading(false)
  }

  useEffect(() => {
    // Initialize with mock data
    const mockData: MarketData[] = [
      {
        id: 'bitcoin',
        name: 'Bitcoin',
        symbol: 'BTC',
        price: 43250,
        change: 2.5,
        volume: 28500000000,
        marketCap: 850000000000,
        type: 'crypto'
      },
      {
        id: 'ethereum',
        name: 'Ethereum',
        symbol: 'ETH',
        price: 2650,
        change: 1.8,
        volume: 15200000000,
        marketCap: 320000000000,
        type: 'crypto'
      },
      {
        id: 'apple',
        name: 'Apple Inc.',
        symbol: 'AAPL',
        price: 195.50,
        change: -0.5,
        volume: 52000000,
        marketCap: 3100000000000,
        type: 'stock'
      }
    ]
    
    updateMarketData(mockData)
  }, [])

  return (
    <MarketContext.Provider value={{ marketData, isLoading, error, updateMarketData }}>
      {children}
    </MarketContext.Provider>
  )
}

export function useMarketContext() {
  const context = useContext(MarketContext)
  if (context === undefined) {
    throw new Error('useMarketContext must be used within a MarketProvider')
  }
  return context
}