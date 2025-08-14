export interface Alert {
  id: string
  symbol: string
  name: string
  currentPrice: number
  targetPrice: number
  type: 'above' | 'below'
  status: 'active' | 'triggered' | 'expired'
  createdAt: string
}

export interface AlertNotification {
  id: string
  alertId: string
  message: string
  type: 'email' | 'push' | 'sms'
  timestamp: string
  delivered: boolean
}