import axios from 'axios'
import { connectRedis } from './redis'

// CoinGecko API for Crypto Data (Free)
export const fetchCryptoData = async () => {
  try {
    // Check Redis cache first
    const redis = await connectRedis()
    const cacheKey = 'crypto_data'
    const cached = await redis.get(cacheKey)
    
    if (cached) {
      return JSON.parse(cached)
    }

    const response = await axios.get('https://api.coingecko.com/api/v3/coins/markets', {
      params: {
        vs_currency: 'usd',
        order: 'market_cap_desc',
        per_page: 100,
        page: 1,
        sparkline: false,
        price_change_percentage: '24h'
      },
      headers: {
        'x-cg-demo-api-key': process.env.COINGECKO_API_KEY
      }
    })
    
    const data = response.data.map((coin: any) => ({
      id: coin.id,
      symbol: coin.symbol.toUpperCase(),
      name: coin.name,
      current_price: coin.current_price,
      price_change_24h: coin.price_change_24h,
      price_change_percentage_24h: coin.price_change_percentage_24h,
      volume_24h: coin.total_volume,
      market_cap: coin.market_cap,
      market_type: 'crypto',
      image: coin.image
    }))
    
    // Cache for 5 minutes
    await redis.setEx(cacheKey, 300, JSON.stringify(data))
    
    return data
  } catch (error) {
    console.error('Error fetching crypto data:', error)
    return []
  }
}

// Alpha Vantage API for Global Stocks (Free)
export const fetchGlobalStockData = async () => {
  try {
    const symbols = ['AAPL', 'GOOGL', 'MSFT', 'AMZN', 'TSLA', 'META', 'NVDA', 'NFLX', 'BABA', 'V']
    const stockData = []
    
    for (const symbol of symbols) {
      try {
        const response = await axios.get('https://www.alphavantage.co/query', {
          params: {
            function: 'GLOBAL_QUOTE',
            symbol: symbol,
            apikey: process.env.ALPHA_VANTAGE_API_KEY
          }
        })
        
        const quote = response.data['Global Quote']
        if (quote) {
          stockData.push({
            id: symbol.toLowerCase(),
            symbol: symbol,
            name: symbol,
            current_price: parseFloat(quote['05. price']),
            price_change_24h: parseFloat(quote['09. change']),
            price_change_percentage_24h: parseFloat(quote['10. change percent'].replace('%', '')),
            volume_24h: parseInt(quote['06. volume']),
            market_cap: 0, // Not available in free tier
            market_type: 'stock'
          })
        }
        
        // Rate limiting for free tier
        await new Promise(resolve => setTimeout(resolve, 12000))
      } catch (error) {
        console.error(`Error fetching ${symbol}:`, error)
      }
    }
    
    return stockData
  } catch (error) {
    console.error('Error fetching global stock data:', error)
    return []
  }
}

// Yahoo Finance API for Indian Stocks (Free)
export const fetchIndianStockData = async () => {
  try {
    // Check Redis cache first
    const redis = await connectRedis()
    const cacheKey = 'indian_stock_data'
    const cached = await redis.get(cacheKey)
    
    if (cached) {
      return JSON.parse(cached)
    }

    const symbols = ['RELIANCE.NS', 'TCS.NS', 'INFY.NS', 'HDFCBANK.NS', 'ICICIBANK.NS', 'HINDUNILVR.NS', 'ITC.NS', 'SBIN.NS', 'BHARTIARTL.NS', 'KOTAKBANK.NS']
    const stockData = []
    
    for (const symbol of symbols) {
      try {
        const response = await axios.get(`https://query1.finance.yahoo.com/v8/finance/chart/${symbol}`, {
          params: {
            range: '1d',
            interval: '1d'
          }
        })
        
        const result = response.data.chart.result[0]
        const meta = result.meta
        const quote = result.indicators.quote[0]
        
        if (meta && quote) {
          stockData.push({
            id: symbol.toLowerCase(),
            symbol: symbol.replace('.NS', ''),
            name: meta.longName || symbol,
            current_price: meta.regularMarketPrice,
            price_change_24h: meta.regularMarketPrice - meta.previousClose,
            price_change_percentage_24h: ((meta.regularMarketPrice - meta.previousClose) / meta.previousClose) * 100,
            volume_24h: meta.regularMarketVolume,
            market_cap: meta.marketCap || 0,
            market_type: 'indian_stock'
          })
        }
        
        // Rate limiting
        await new Promise(resolve => setTimeout(resolve, 1000))
      } catch (error) {
        console.error(`Error fetching ${symbol}:`, error)
      }
    }
    
    // Cache for 5 minutes
    await redis.setEx(cacheKey, 300, JSON.stringify(stockData))
    
    return stockData
  } catch (error) {
    console.error('Error fetching Indian stock data:', error)
    return []
  }
}

// News API for Sentiment Analysis (Free)
export const fetchNewsData = async (symbol: string) => {
  try {
    const response = await axios.get('https://newsapi.org/v2/everything', {
      params: {
        q: symbol,
        sortBy: 'publishedAt',
        pageSize: 20,
        language: 'en',
        apiKey: process.env.NEWS_API_KEY
      }
    })
    
    return response.data.articles.map((article: any) => ({
      title: article.title,
      description: article.description,
      content: article.content,
      url: article.url,
      publishedAt: article.publishedAt,
      source: article.source.name
    }))
  } catch (error) {
    console.error('Error fetching news data:', error)
    return []
  }
}

// Historical Price Data
export const fetchHistoricalData = async (symbol: string, marketType: string, days: number = 30) => {
  try {
    if (marketType === 'crypto') {
      const response = await axios.get(`https://api.coingecko.com/api/v3/coins/${symbol}/market_chart`, {
        params: {
          vs_currency: 'usd',
          days: days,
          interval: 'daily'
        },
        headers: {
          'x-cg-demo-api-key': process.env.COINGECKO_API_KEY
        }
      })
      
      return response.data.prices.map(([timestamp, price]: [number, number]) => ({
        timestamp: new Date(timestamp),
        price: price,
        volume: 0
      }))
    } else {
      // For stocks, use Alpha Vantage or Yahoo Finance
      const response = await axios.get('https://www.alphavantage.co/query', {
        params: {
          function: 'TIME_SERIES_DAILY',
          symbol: symbol,
          outputsize: 'compact',
          apikey: process.env.ALPHA_VANTAGE_API_KEY
        }
      })
      
      const timeSeries = response.data['Time Series (Daily)']
      if (!timeSeries) return []
      
      return Object.entries(timeSeries).map(([date, data]: [string, any]) => ({
        timestamp: new Date(date),
        price: parseFloat(data['4. close']),
        volume: parseInt(data['5. volume'])
      })).slice(0, days)
    }
  } catch (error) {
    console.error('Error fetching historical data:', error)
    return []
  }
}