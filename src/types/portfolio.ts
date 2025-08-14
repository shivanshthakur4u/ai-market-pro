export interface PortfolioHolding {
  id: string
  symbol: string
  name: string
  quantity: number
  averagePrice: number
  currentPrice: number
  currentValue: number
  gainLoss: number
  gainLossPercentage: number
}

export interface Portfolio {
  holdings: PortfolioHolding[]
  totalValue: number
  totalGain: number
  totalGainPercentage: number
}