export interface Prediction {
  id: string
  symbol: string
  name: string
  currentPrice: number
  targetPrice: number
  stopLoss: number
  direction: 'up' | 'down'
  percentage: number
  confidence: number
  sentiment: number
  timeframe: string
  analysis: string
  timestamp: string
}

export interface PredictionResponse {
  predictions: Prediction[]
  metadata: {
    model: string
    accuracy: number
    lastUpdated: string
  }
}