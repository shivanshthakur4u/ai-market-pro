'use client'

import { useState, useEffect } from 'react'
import { MarketData } from '@/types/market'

export function useMarketData() {
  const [cryptoData, setCryptoData] = useState<MarketData[]>([])
  const [stockData, setStockData] = useState<MarketData[]>([])
  const [indianStockData, setIndianStockData] = useState<MarketData[]>([])
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    // Mock data for demonstration
    const mockCryptoData: MarketData[] = [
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
        id: 'solana',
        name: 'Solana',
        symbol: 'SOL',
        price: 105.50,
        change: -3.2,
        volume: 2800000000,
        marketCap: 45000000000,
        type: 'crypto'
      }
    ]

    const mockStockData: MarketData[] = [
      {
        id: 'apple',
        name: 'Apple Inc.',
        symbol: 'AAPL',
        price: 195.50,
        change: -0.5,
        volume: 52000000,
        marketCap: 3100000000000,
        type: 'stock'
      },
      {
        id: 'microsoft',
        name: 'Microsoft',
        symbol: 'MSFT',
        price: 420.30,
        change: 1.2,
        volume: 28000000,
        marketCap: 3150000000000,
        type: 'stock'
      },
      {
        id: 'google',
        name: 'Alphabet Inc.',
        symbol: 'GOOGL',
        price: 155.80,
        change: 0.8,
        volume: 35000000,
        marketCap: 1950000000000,
        type: 'stock'
      }
    ]

    const mockIndianStockData: MarketData[] = [
      {
        id: 'reliance',
        name: 'Reliance Industries',
        symbol: 'RELIANCE',
        price: 2850.75,
        change: 1.5,
        volume: 8500000,
        marketCap: 19250000000000,
        type: 'indian_stock'
      },
      {
        id: 'tcs',
        name: 'Tata Consultancy Services',
        symbol: 'TCS',
        price: 3950.20,
        change: 2.1,
        volume: 3200000,
        marketCap: 14500000000000,
        type: 'indian_stock'
      },
      {
        id: 'infy',
        name: 'Infosys Limited',
        symbol: 'INFY',
        price: 1650.90,
        change: -0.8,
        volume: 6800000,
        marketCap: 6850000000000,
        type: 'indian_stock'
      }
    ]

    setCryptoData(mockCryptoData)
    setStockData(mockStockData)
    setIndianStockData(mockIndianStockData)
    setIsLoading(false)
  }, [])

  return {
    cryptoData,
    stockData,
    indianStockData,
    isLoading
  }
}