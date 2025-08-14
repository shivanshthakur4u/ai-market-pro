import axios from 'axios'
import { fetchNewsData } from './marketData'

// Sentiment analysis using multiple sources
export class SentimentAnalyzer {
  
  // Analyze sentiment from news articles
  async analyzeNewsSentiment(symbol: string): Promise<number> {
    try {
      const articles = await fetchNewsData(symbol)
      if (articles.length === 0) return 0.5
      
      let totalSentiment = 0
      let validArticles = 0
      
      for (const article of articles) {
        const sentiment = await this.analyzeSentimentWithHuggingFace(
          `${article.title} ${article.description}`
        )
        if (sentiment !== null) {
          totalSentiment += sentiment
          validArticles++
        }
      }
      
      return validArticles > 0 ? totalSentiment / validArticles : 0.5
    } catch (error) {
      console.error('Error analyzing news sentiment:', error)
      return 0.5
    }
  }
  
  // Analyze social media sentiment (Twitter/Reddit)
  async analyzeSocialSentiment(symbol: string): Promise<{
    twitter: number
    reddit: number
    overall: number
    sources: any[]
  }> {
    try {
      const [twitterSentiment, redditSentiment] = await Promise.all([
        this.analyzeTwitterSentiment(symbol),
        this.analyzeRedditSentiment(symbol)
      ])
      
      const overall = (twitterSentiment.score + redditSentiment.score) / 2
      
      return {
        twitter: twitterSentiment.score,
        reddit: redditSentiment.score,
        overall,
        sources: [...twitterSentiment.sources, ...redditSentiment.sources]
      }
    } catch (error) {
      console.error('Error analyzing social sentiment:', error)
      return {
        twitter: 0.5,
        reddit: 0.5,
        overall: 0.5,
        sources: []
      }
    }
  }
  
  // Twitter sentiment analysis
  private async analyzeTwitterSentiment(symbol: string): Promise<{
    score: number
    sources: any[]
  }> {
    try {
      // Using Twitter API v2 (requires bearer token)
      const response = await axios.get('https://api.twitter.com/2/tweets/search/recent', {
        params: {
          query: `${symbol} -is:retweet lang:en`,
          max_results: 100,
          'tweet.fields': 'created_at,public_metrics,author_id'
        },
        headers: {
          'Authorization': `Bearer ${process.env.TWITTER_BEARER_TOKEN}`
        }
      })
      
      const tweets = response.data.data || []
      let totalSentiment = 0
      let validTweets = 0
      const sources = []
      
      for (const tweet of tweets.slice(0, 20)) {
        const sentiment = await this.analyzeSentimentWithHuggingFace(tweet.text)
        if (sentiment !== null) {
          totalSentiment += sentiment
          validTweets++
          sources.push({
            type: 'twitter',
            content: tweet.text,
            sentiment,
            timestamp: tweet.created_at,
            author: `@user_${tweet.author_id}`,
            metrics: tweet.public_metrics
          })
        }
      }
      
      return {
        score: validTweets > 0 ? totalSentiment / validTweets : 0.5,
        sources
      }
    } catch (error) {
      console.error('Error fetching Twitter data:', error)
      return { score: 0.5, sources: [] }
    }
  }
  
  // Reddit sentiment analysis
  private async analyzeRedditSentiment(symbol: string): Promise<{
    score: number
    sources: any[]
  }> {
    try {
      if (!process.env.REDDIT_CLIENT_ID || !process.env.REDDIT_CLIENT_SECRET) {
        console.warn('Reddit API credentials not configured')
        return { score: 0.5, sources: [] }
      }

      // Get Reddit access token
      const authResponse = await axios.post('https://www.reddit.com/api/v1/access_token',
        'grant_type=client_credentials',
        {
          headers: {
            'Authorization': `Basic ${Buffer.from(`${process.env.REDDIT_CLIENT_ID}:${process.env.REDDIT_CLIENT_SECRET}`).toString('base64')}`,
            'Content-Type': 'application/x-www-form-urlencoded',
            'User-Agent': 'MarketAI/1.0'
          }
        }
      )
      
      const accessToken = authResponse.data.access_token
      
      // Search for posts about the symbol
      const searchResponse = await axios.get(`https://oauth.reddit.com/search`, {
        params: {
          q: symbol,
          sort: 'new',
          limit: 50,
          type: 'link'
        },
        headers: {
          'Authorization': `Bearer ${accessToken}`,
          'User-Agent': 'MarketAI/1.0'
        }
      })
      
      const posts = searchResponse.data.data.children || []
      let totalSentiment = 0
      let validPosts = 0
      const sources = []
      
      for (const post of posts.slice(0, 20)) {
        const postData = post.data
        const text = `${postData.title} ${postData.selftext || ''}`
        const sentiment = await this.analyzeSentimentWithHuggingFace(text)
        
        if (sentiment !== null) {
          totalSentiment += sentiment
          validPosts++
          sources.push({
            type: 'reddit',
            content: text,
            sentiment,
            timestamp: new Date(postData.created_utc * 1000).toISOString(),
            author: `u/${postData.author}`,
            subreddit: postData.subreddit,
            score: postData.score
          })
        }
      }
      
      return {
        score: validPosts > 0 ? totalSentiment / validPosts : 0.5,
        sources
      }
    } catch (error) {
      console.error('Error fetching Reddit data:', error)
      return { score: 0.5, sources: [] }
    }
  }
  
  // Hugging Face sentiment analysis
  private async analyzeSentimentWithHuggingFace(text: string): Promise<number | null> {
    try {
      if (!process.env.HUGGING_FACE_API_KEY) {
        console.warn('Hugging Face API key not configured')
        return this.analyzeWithVADER(text)
      }

      const response = await axios.post(
        'https://api-inference.huggingface.co/models/ProsusAI/finbert',
        { inputs: text },
        {
          headers: {
            'Authorization': `Bearer ${process.env.HUGGING_FACE_API_KEY}`,
            'Content-Type': 'application/json'
          }
        }
      )
      
      const result = response.data[0]
      if (!result) return null
      
      // FinBERT returns positive, negative, neutral
      const positive = result.find((r: any) => r.label === 'positive')?.score || 0
      const negative = result.find((r: any) => r.label === 'negative')?.score || 0
      const neutral = result.find((r: any) => r.label === 'neutral')?.score || 0
      
      // Convert to 0-1 scale (0 = very negative, 0.5 = neutral, 1 = very positive)
      return (positive + (neutral * 0.5)) / (positive + negative + neutral)
    } catch (error) {
      console.error('Error with Hugging Face sentiment analysis:', error)
      return null
    }
  }
  
  // Fallback VADER sentiment analysis (local)
  private analyzeWithVADER(text: string): number {
    // Simple keyword-based sentiment for fallback
    const positiveWords = ['bullish', 'buy', 'moon', 'pump', 'gain', 'profit', 'up', 'rise', 'good', 'great', 'excellent']
    const negativeWords = ['bearish', 'sell', 'dump', 'loss', 'down', 'fall', 'bad', 'terrible', 'crash', 'drop']
    
    const words = text.toLowerCase().split(/\s+/)
    let score = 0
    
    for (const word of words) {
      if (positiveWords.includes(word)) score += 1
      if (negativeWords.includes(word)) score -= 1
    }
    
    // Normalize to 0-1 scale
    const normalizedScore = Math.max(0, Math.min(1, (score + 5) / 10))
    return normalizedScore
  }
  
  // Comprehensive sentiment analysis
  async getComprehensiveSentiment(symbol: string): Promise<{
    overall: number
    news: number
    social: {
      twitter: number
      reddit: number
      overall: number
    }
    sources: any[]
    confidence: number
  }> {
    try {
      const [newsSentiment, socialSentiment] = await Promise.all([
        this.analyzeNewsSentiment(symbol),
        this.analyzeSocialSentiment(symbol)
      ])
      
      // Weight news sentiment more heavily than social
      const overall = (newsSentiment * 0.6) + (socialSentiment.overall * 0.4)
      
      // Calculate confidence based on number of sources
      const totalSources = socialSentiment.sources.length
      const confidence = Math.min(100, (totalSources / 20) * 100)
      
      return {
        overall,
        news: newsSentiment,
        social: {
          twitter: socialSentiment.twitter,
          reddit: socialSentiment.reddit,
          overall: socialSentiment.overall
        },
        sources: socialSentiment.sources,
        confidence
      }
    } catch (error) {
      console.error('Error in comprehensive sentiment analysis:', error)
      return {
        overall: 0.5,
        news: 0.5,
        social: {
          twitter: 0.5,
          reddit: 0.5,
          overall: 0.5
        },
        sources: [],
        confidence: 0
      }
    }
  }
}

export const sentimentAnalyzer = new SentimentAnalyzer()