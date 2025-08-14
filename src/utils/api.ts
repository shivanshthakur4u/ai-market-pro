import axios from 'axios'

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3001'

export const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
})

// Crypto API endpoints
export const cryptoApi = {
  getMarketData: () => api.get('/crypto/market-data'),
  getPredictions: (timeframe: string) => api.get(`/crypto/predictions?timeframe=${timeframe}`),
  getSentiment: (symbol: string) => api.get(`/crypto/sentiment/${symbol}`),
}

// Stock API endpoints
export const stockApi = {
  getMarketData: () => api.get('/stocks/market-data'),
  getPredictions: (timeframe: string) => api.get(`/stocks/predictions?timeframe=${timeframe}`),
  getSentiment: (symbol: string) => api.get(`/stocks/sentiment/${symbol}`),
}

// Indian stock API endpoints
export const indianStockApi = {
  getMarketData: () => api.get('/indian-stocks/market-data'),
  getPredictions: (timeframe: string) => api.get(`/indian-stocks/predictions?timeframe=${timeframe}`),
  getSentiment: (symbol: string) => api.get(`/indian-stocks/sentiment/${symbol}`),
}

// Portfolio API endpoints
export const portfolioApi = {
  getHoldings: () => api.get('/portfolio/holdings'),
  addHolding: (data: any) => api.post('/portfolio/holdings', data),
  updateHolding: (id: string, data: any) => api.put(`/portfolio/holdings/${id}`, data),
  deleteHolding: (id: string) => api.delete(`/portfolio/holdings/${id}`),
}

// Alerts API endpoints
export const alertsApi = {
  getAlerts: () => api.get('/alerts'),
  createAlert: (data: any) => api.post('/alerts', data),
  updateAlert: (id: string, data: any) => api.put(`/alerts/${id}`, data),
  deleteAlert: (id: string) => api.delete(`/alerts/${id}`),
}