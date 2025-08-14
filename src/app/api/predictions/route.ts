import { NextRequest, NextResponse } from 'next/server'
import { supabase } from '@/lib/supabase'
import { aiModel } from '@/lib/aiModel'

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const symbol = searchParams.get('symbol')
    const marketType = searchParams.get('marketType')
    const timeframe = searchParams.get('timeframe')

    let query = supabase
      .from('predictions')
      .select('*')
      .order('created_at', { ascending: false })

    if (symbol) {
      query = query.eq('symbol', symbol.toUpperCase())
    }
    if (marketType) {
      query = query.eq('market_type', marketType)
    }
    if (timeframe) {
      query = query.eq('timeframe', timeframe)
    }

    const { data, error } = await query.limit(50)

    if (error) {
      return NextResponse.json({ error: error.message }, { status: 500 })
    }

    return NextResponse.json({ predictions: data })
  } catch (error) {
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
  }
}

export async function POST(request: NextRequest) {
  try {
    const { symbol, marketType, timeframe } = await request.json()

    if (!symbol || !marketType || !timeframe) {
      return NextResponse.json({ error: 'Missing required parameters' }, { status: 400 })
    }

    const prediction = await aiModel.predict(symbol.toUpperCase(), marketType, timeframe)

    return NextResponse.json({ prediction })
  } catch (error) {
    console.error('Error creating prediction:', error)
    return NextResponse.json({ error: 'Failed to create prediction' }, { status: 500 })
  }
}