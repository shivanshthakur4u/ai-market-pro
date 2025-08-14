import nodemailer from 'nodemailer'
import admin from 'firebase-admin'

// Initialize Firebase Admin (for push notifications)
if (!admin.apps.length && process.env.FIREBASE_PROJECT_ID) {
  admin.initializeApp({
    credential: admin.credential.cert({
      projectId: process.env.FIREBASE_PROJECT_ID,
      privateKey: process.env.FIREBASE_PRIVATE_KEY?.replace(/\\n/g, '\n'),
      clientEmail: process.env.FIREBASE_CLIENT_EMAIL,
    }),
  })
}

// Email transporter
const emailTransporter = process.env.SMTP_HOST ? nodemailer.createTransporter({
  host: process.env.SMTP_HOST,
  port: parseInt(process.env.SMTP_PORT || '587'),
  secure: false,
  auth: {
    user: process.env.SMTP_USER,
    pass: process.env.SMTP_PASS,
  },
}) : null

export class NotificationService {
  
  // Send email notification
  async sendEmail(to: string, subject: string, html: string): Promise<boolean> {
    try {
      await emailTransporter.sendMail({
        from: process.env.SMTP_USER,
        to,
        subject,
        html,
      })
      return true
    } catch (error) {
      console.error('Error sending email:', error)
      return false
    }
  }
  
  // Send push notification
  async sendPushNotification(
    token: string, 
    title: string, 
    body: string, 
    data?: any
  ): Promise<boolean> {
    try {
      await admin.messaging().send({
        token,
        notification: {
          title,
          body,
        },
        data: data || {},
      })
      return true
    } catch (error) {
      console.error('Error sending push notification:', error)
      return false
    }
  }
  
  // Send price alert notification
  async sendPriceAlert(
    user: any, 
    alert: any, 
    currentPrice: number
  ): Promise<void> {
    const symbol = alert.symbol
    const targetPrice = alert.target_value
    const alertType = alert.alert_type
    
    const title = `Price Alert: ${symbol}`
    const message = `${symbol} has ${alertType === 'price_above' ? 'risen above' : 'fallen below'} $${targetPrice}. Current price: $${currentPrice}`
    
    // Send notifications based on user preferences
    const promises = []
    
    if (alert.notification_methods.includes('email')) {
      const emailHtml = `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
          <h2 style="color: #2563eb;">Price Alert Triggered</h2>
          <div style="background: #f8fafc; padding: 20px; border-radius: 8px; margin: 20px 0;">
            <h3>${symbol}</h3>
            <p><strong>Alert Type:</strong> ${alertType === 'price_above' ? 'Price Above' : 'Price Below'}</p>
            <p><strong>Target Price:</strong> $${targetPrice}</p>
            <p><strong>Current Price:</strong> $${currentPrice}</p>
            <p><strong>Time:</strong> ${new Date().toLocaleString()}</p>
          </div>
          <p>This alert was triggered by your MarketAI Pro account.</p>
        </div>
      `
      promises.push(this.sendEmail(user.email, title, emailHtml))
    }
    
    if (alert.notification_methods.includes('push') && user.fcm_token) {
      promises.push(this.sendPushNotification(
        user.fcm_token,
        title,
        message,
        {
          type: 'price_alert',
          symbol,
          currentPrice: currentPrice.toString(),
          targetPrice: targetPrice.toString()
        }
      ))
    }
    
    await Promise.all(promises)
  }
  
  // Send prediction notification
  async sendPredictionNotification(
    user: any, 
    prediction: any
  ): Promise<void> {
    const title = `New AI Prediction: ${prediction.symbol}`
    const direction = prediction.prediction_type === 'bullish' ? '📈' : '📉'
    const message = `${direction} ${prediction.symbol} predicted to ${prediction.prediction_type === 'bullish' ? 'rise' : 'fall'} to $${prediction.predicted_price} (${prediction.confidence_score}% confidence)`
    
    const emailHtml = `
      <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
        <h2 style="color: #2563eb;">New AI Prediction</h2>
        <div style="background: ${prediction.prediction_type === 'bullish' ? '#ecfdf5' : '#fef2f2'}; padding: 20px; border-radius: 8px; margin: 20px 0;">
          <h3>${prediction.symbol} ${direction}</h3>
          <p><strong>Current Price:</strong> $${prediction.current_price}</p>
          <p><strong>Predicted Price:</strong> $${prediction.predicted_price}</p>
          <p><strong>Confidence:</strong> ${prediction.confidence_score}%</p>
          <p><strong>Timeframe:</strong> ${prediction.timeframe}</p>
          <p><strong>Target:</strong> $${prediction.target_price}</p>
          <p><strong>Stop Loss:</strong> $${prediction.stop_loss}</p>
        </div>
        <div style="background: #f8fafc; padding: 15px; border-radius: 8px;">
          <h4>AI Analysis:</h4>
          <p>${prediction.reasoning}</p>
        </div>
      </div>
    `
    
    const promises = []
    
    if (user.email_notifications) {
      promises.push(this.sendEmail(user.email, title, emailHtml))
    }
    
    if (user.push_notifications && user.fcm_token) {
      promises.push(this.sendPushNotification(
        user.fcm_token,
        title,
        message,
        {
          type: 'prediction',
          symbol: prediction.symbol,
          predictionType: prediction.prediction_type,
          confidence: prediction.confidence_score.toString()
        }
      ))
    }
    
    await Promise.all(promises)
  }
  
  // Send portfolio update
  async sendPortfolioUpdate(
    user: any, 
    portfolioSummary: any
  ): Promise<void> {
    const title = 'Portfolio Update'
    const totalValue = portfolioSummary.totalValue
    const totalGain = portfolioSummary.totalGain
    const gainPercentage = portfolioSummary.gainPercentage
    
    const message = `Portfolio value: $${totalValue.toLocaleString()} (${gainPercentage > 0 ? '+' : ''}${gainPercentage.toFixed(2)}%)`
    
    const emailHtml = `
      <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
        <h2 style="color: #2563eb;">Portfolio Update</h2>
        <div style="background: #f8fafc; padding: 20px; border-radius: 8px; margin: 20px 0;">
          <h3>Portfolio Summary</h3>
          <p><strong>Total Value:</strong> $${totalValue.toLocaleString()}</p>
          <p><strong>Total Gain/Loss:</strong> <span style="color: ${totalGain >= 0 ? '#10b981' : '#ef4444'}">$${totalGain.toLocaleString()} (${gainPercentage.toFixed(2)}%)</span></p>
          <p><strong>Last Updated:</strong> ${new Date().toLocaleString()}</p>
        </div>
        <div style="background: #f8fafc; padding: 15px; border-radius: 8px;">
          <h4>Top Holdings:</h4>
          ${portfolioSummary.topHoldings.map((holding: any) => `
            <p>${holding.symbol}: $${holding.value.toLocaleString()} (${holding.percentage.toFixed(1)}%)</p>
          `).join('')}
        </div>
      </div>
    `
    
    if (user.portfolio_notifications && user.email) {
      await this.sendEmail(user.email, title, emailHtml)
    }
  }
}

export const notificationService = new NotificationService()