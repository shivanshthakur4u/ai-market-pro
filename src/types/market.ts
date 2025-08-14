export interface MarketData {
  id: string
  name: string
  symbol: string
  price: number
  change: number
  volume: number
  marketCap: number
  type: 'crypto' | 'stock' | 'indian_stock'
}

export interface MarketResponse {
  data: MarketData[]
  timestamp: string
  status: 'success' | 'error'
}