import { NextRequest, NextResponse } from 'next/server'
import { supabase } from '@/lib/supabase'
import { fetchCryptoData, fetchGlobalStockData, fetchIndianStockData } from '@/lib/marketData'

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const marketType = searchParams.get('marketType')
    const symbol = searchParams.get('symbol')

    let query = supabase
      .from('market_data')
      .select('*')
      .order('market_cap', { ascending: false })

    if (marketType) {
      query = query.eq('market_type', marketType)
    }
    if (symbol) {
      query = query.eq('symbol', symbol.toUpperCase())
    }

    const { data, error } = await query.limit(100)

    if (error) {
      return NextResponse.json({ error: error.message }, { status: 500 })
    }

    return NextResponse.json({ data })
  } catch (error) {
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
  }
}

export async function POST(request: NextRequest) {
  try {
    const { marketType } = await request.json()

    let data = []
    
    switch (marketType) {
      case 'crypto':
        data = await fetchCryptoData()
        break
      case 'stock':
        data = await fetchGlobalStockData()
        break
      case 'indian_stock':
        data = await fetchIndianStockData()
        break
      default:
        return NextResponse.json({ error: 'Invalid market type' }, { status: 400 })
    }

    // Store in database
    for (const item of data) {
      await supabase.from('market_data').upsert({
        symbol: item.symbol,
        market_type: item.market_type,
        current_price: item.current_price,
        price_change_24h: item.price_change_24h,
        price_change_percentage_24h: item.price_change_percentage_24h,
        volume_24h: item.volume_24h,
        market_cap: item.market_cap,
        sentiment_score: 0.5,
        sentiment_sources: {},
        technical_indicators: {},
        news_sentiment: {},
        social_sentiment: {},
        updated_at: new Date().toISOString()
      }, {
        onConflict: 'symbol,market_type'
      })
    }

    return NextResponse.json({ data, count: data.length })
  } catch (error) {
    console.error('Error fetching market data:', error)
    return NextResponse.json({ error: 'Failed to fetch market data' }, { status: 500 })
  }
}