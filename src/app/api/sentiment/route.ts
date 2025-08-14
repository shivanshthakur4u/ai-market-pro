import { NextRequest, NextResponse } from 'next/server'
import { sentimentAnalyzer } from '@/lib/sentimentAnalysis'
import { supabase } from '@/lib/supabase'

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const symbol = searchParams.get('symbol')

    if (!symbol) {
      return NextResponse.json({ error: 'Symbol is required' }, { status: 400 })
    }

    // Get cached sentiment data first
    const { data: cachedData } = await supabase
      .from('market_data')
      .select('sentiment_score, news_sentiment, social_sentiment, sentiment_sources, updated_at')
      .eq('symbol', symbol.toUpperCase())
      .single()

    // If data is recent (less than 15 minutes old), return cached data
    if (cachedData && cachedData.updated_at) {
      const lastUpdate = new Date(cachedData.updated_at)
      const now = new Date()
      const diffMinutes = (now.getTime() - lastUpdate.getTime()) / (1000 * 60)

      if (diffMinutes < 15) {
        return NextResponse.json({
          symbol: symbol.toUpperCase(),
          overall: cachedData.sentiment_score,
          news: cachedData.news_sentiment?.score || 0.5,
          social: cachedData.social_sentiment || { twitter: 0.5, reddit: 0.5, overall: 0.5 },
          sources: cachedData.sentiment_sources || [],
          cached: true,
          lastUpdate: cachedData.updated_at
        })
      }
    }

    // Fetch fresh sentiment data
    const sentiment = await sentimentAnalyzer.getComprehensiveSentiment(symbol.toUpperCase())

    // Update cache
    await supabase
      .from('market_data')
      .update({
        sentiment_score: sentiment.overall,
        news_sentiment: { score: sentiment.news },
        social_sentiment: sentiment.social,
        sentiment_sources: sentiment.sources,
        updated_at: new Date().toISOString()
      })
      .eq('symbol', symbol.toUpperCase())

    return NextResponse.json({
      symbol: symbol.toUpperCase(),
      ...sentiment,
      cached: false,
      lastUpdate: new Date().toISOString()
    })
  } catch (error) {
    console.error('Error fetching sentiment:', error)
    return NextResponse.json({ error: 'Failed to fetch sentiment data' }, { status: 500 })
  }
}