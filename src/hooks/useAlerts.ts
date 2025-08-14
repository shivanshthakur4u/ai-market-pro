'use client'

import { useState, useEffect } from 'react'
import { Alert } from '@/types/alert'

export function useAlerts() {
  const [alerts, setAlerts] = useState<Alert[]>([])
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    // Mock alerts data
    const mockAlerts: Alert[] = [
      {
        id: '1',
        symbol: 'BTC',
        name: 'Bitcoin',
        currentPrice: 43250,
        targetPrice: 45000,
        type: 'above',
        status: 'active',
        createdAt: '2024-01-15 10:30:00'
      },
      {
        id: '2',
        symbol: 'ETH',
        name: 'Ethereum',
        currentPrice: 2650,
        targetPrice: 2500,
        type: 'below',
        status: 'active',
        createdAt: '2024-01-15 09:15:00'
      },
      {
        id: '3',
        symbol: 'AAPL',
        name: 'Apple Inc.',
        currentPrice: 195.50,
        targetPrice: 200.00,
        type: 'above',
        status: 'triggered',
        createdAt: '2024-01-14 16:45:00'
      }
    ]

    setAlerts(mockAlerts)
    setIsLoading(false)
  }, [])

  return {
    alerts,
    isLoading
  }
}