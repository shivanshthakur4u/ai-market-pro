import cron from 'node-cron'
import { supabase } from './supabase'
import { fetchCryptoData, fetchGlobalStockData, fetchIndianStockData } from './marketData'
import { sentimentAnalyzer } from './sentimentAnalysis'
import { aiModel } from './aiModel'
import { notificationService } from './notifications'

export class DataUpdater {
  private isRunning = false

  // Start all scheduled tasks
  start() {
    if (this.isRunning) return
    this.isRunning = true

    console.log('Starting data updater services...')

    // Update market data every 5 minutes
    cron.schedule('*/5 * * * *', async () => {
      await this.updateMarketData()
    })

    // Update sentiment analysis every 15 minutes
    cron.schedule('*/15 * * * *', async () => {
      await this.updateSentimentData()
    })

    // Generate AI predictions every hour
    cron.schedule('0 * * * *', async () => {
      await this.generatePredictions()
    })

    // Check alerts every minute
    cron.schedule('* * * * *', async () => {
      await this.checkAlerts()
    })

    // Evaluate expired predictions every hour
    cron.schedule('0 * * * *', async () => {
      await aiModel.evaluateExpiredPredictions()
    })

    // Update portfolio values every 10 minutes
    cron.schedule('*/10 * * * *', async () => {
      await this.updatePortfolioValues()
    })

    console.log('Data updater services started successfully')
  }

  // Update market data from APIs
  private async updateMarketData() {
    try {
      console.log('Updating market data...')

      const [cryptoData, stockData, indianStockData] = await Promise.all([
        fetchCryptoData(),
        fetchGlobalStockData(),
        fetchIndianStockData()
      ])

      const allData = [...cryptoData, ...stockData, ...indianStockData]

      for (const data of allData) {
        await supabase.from('market_data').upsert({
          symbol: data.symbol,
          market_type: data.market_type,
          current_price: data.current_price,
          price_change_24h: data.price_change_24h,
          price_change_percentage_24h: data.price_change_percentage_24h,
          volume_24h: data.volume_24h,
          market_cap: data.market_cap,
          sentiment_score: 0.5, // Will be updated by sentiment analysis
          sentiment_sources: {},
          technical_indicators: {},
          news_sentiment: {},
          social_sentiment: {},
          updated_at: new Date().toISOString()
        }, {
          onConflict: 'symbol,market_type'
        })
      }

      console.log(`Updated ${allData.length} market data entries`)
    } catch (error) {
      console.error('Error updating market data:', error)
    }
  }

  // Update sentiment analysis for all symbols
  private async updateSentimentData() {
    try {
      console.log('Updating sentiment data...')

      const { data: marketData } = await supabase
        .from('market_data')
        .select('symbol, market_type')
        .limit(20) // Limit to avoid API rate limits

      if (!marketData) return

      for (const item of marketData) {
        try {
          const sentiment = await sentimentAnalyzer.getComprehensiveSentiment(item.symbol)

          await supabase
            .from('market_data')
            .update({
              sentiment_score: sentiment.overall,
              news_sentiment: { score: sentiment.news },
              social_sentiment: {
                twitter: sentiment.social.twitter,
                reddit: sentiment.social.reddit,
                overall: sentiment.social.overall
              },
              sentiment_sources: sentiment.sources,
              updated_at: new Date().toISOString()
            })
            .eq('symbol', item.symbol)
            .eq('market_type', item.market_type)

          // Rate limiting
          await new Promise(resolve => setTimeout(resolve, 2000))
        } catch (error) {
          console.error(`Error updating sentiment for ${item.symbol}:`, error)
        }
      }

      console.log(`Updated sentiment for ${marketData.length} symbols`)
    } catch (error) {
      console.error('Error updating sentiment data:', error)
    }
  }

  // Generate AI predictions for top symbols
  private async generatePredictions() {
    try {
      console.log('Generating AI predictions...')

      const { data: topSymbols } = await supabase
        .from('market_data')
        .select('symbol, market_type')
        .order('market_cap', { ascending: false })
        .limit(10)

      if (!topSymbols) return

      const timeframes = ['1d', '3d', '7d']

      for (const symbol of topSymbols) {
        for (const timeframe of timeframes) {
          try {
            await aiModel.predict(symbol.symbol, symbol.market_type, timeframe)
            
            // Rate limiting
            await new Promise(resolve => setTimeout(resolve, 1000))
          } catch (error) {
            console.error(`Error generating prediction for ${symbol.symbol}:`, error)
          }
        }
      }

      console.log(`Generated predictions for ${topSymbols.length} symbols`)
    } catch (error) {
      console.error('Error generating predictions:', error)
    }
  }

  // Check and trigger alerts
  private async checkAlerts() {
    try {
      const { data: activeAlerts } = await supabase
        .from('alerts')
        .select(`
          *,
          users (email, full_name, fcm_token)
        `)
        .eq('is_active', true)

      if (!activeAlerts) return

      for (const alert of activeAlerts) {
        try {
          const { data: marketData } = await supabase
            .from('market_data')
            .select('current_price')
            .eq('symbol', alert.symbol)
            .eq('market_type', alert.market_type)
            .single()

          if (!marketData) continue

          const currentPrice = marketData.current_price
          let shouldTrigger = false

          if (alert.alert_type === 'price_above' && currentPrice >= alert.target_value) {
            shouldTrigger = true
          } else if (alert.alert_type === 'price_below' && currentPrice <= alert.target_value) {
            shouldTrigger = true
          }

          if (shouldTrigger) {
            // Send notification
            await notificationService.sendPriceAlert(alert.users, alert, currentPrice)

            // Mark alert as triggered and deactivate
            await supabase
              .from('alerts')
              .update({
                is_active: false,
                triggered_at: new Date().toISOString()
              })
              .eq('id', alert.id)

            console.log(`Alert triggered for ${alert.symbol} at $${currentPrice}`)
          }
        } catch (error) {
          console.error(`Error checking alert ${alert.id}:`, error)
        }
      }
    } catch (error) {
      console.error('Error checking alerts:', error)
    }
  }

  // Update portfolio values
  private async updatePortfolioValues() {
    try {
      console.log('Updating portfolio values...')

      const { data: portfolios } = await supabase
        .from('portfolios')
        .select('*')

      if (!portfolios) return

      for (const portfolio of portfolios) {
        try {
          const { data: marketData } = await supabase
            .from('market_data')
            .select('current_price')
            .eq('symbol', portfolio.symbol)
            .eq('market_type', portfolio.market_type)
            .single()

          if (!marketData) continue

          const currentPrice = marketData.current_price
          const totalValue = portfolio.quantity * currentPrice
          const profitLoss = totalValue - (portfolio.quantity * portfolio.average_price)
          const profitLossPercentage = ((currentPrice - portfolio.average_price) / portfolio.average_price) * 100

          await supabase
            .from('portfolios')
            .update({
              current_price: currentPrice,
              total_value: totalValue,
              profit_loss: profitLoss,
              profit_loss_percentage: profitLossPercentage,
              updated_at: new Date().toISOString()
            })
            .eq('id', portfolio.id)
        } catch (error) {
          console.error(`Error updating portfolio ${portfolio.id}:`, error)
        }
      }

      console.log(`Updated ${portfolios.length} portfolio entries`)
    } catch (error) {
      console.error('Error updating portfolio values:', error)
    }
  }

  // Stop all scheduled tasks
  stop() {
    this.isRunning = false
    console.log('Data updater services stopped')
  }
}

export const dataUpdater = new DataUpdater()

// Auto-start in production
if (process.env.NODE_ENV === 'production') {
  dataUpdater.start()
}