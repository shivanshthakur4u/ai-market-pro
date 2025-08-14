import { create } from 'zustand'
import { supabase } from '@/lib/supabase'

interface MarketData {
  id: string
  symbol: string
  market_type: 'crypto' | 'stock' | 'indian_stock'
  current_price: number
  price_change_24h: number
  price_change_percentage_24h: number
  volume_24h: number
  market_cap: number
  sentiment_score: number
  sentiment_sources: any
  technical_indicators: any
  news_sentiment: any
  social_sentiment: any
  updated_at: string
}

interface MarketState {
  marketData: MarketData[]
  selectedMarket: 'crypto' | 'stock' | 'indian_stock'
  isLoading: boolean
  error: string | null
  fetchMarketData: () => Promise<void>
  setSelectedMarket: (market: 'crypto' | 'stock' | 'indian_stock') => void
  subscribeToRealTimeUpdates: () => void
}

export const useMarketStore = create<MarketState>((set, get) => ({
  marketData: [],
  selectedMarket: 'crypto',
  isLoading: false,
  error: null,

  fetchMarketData: async () => {
    set({ isLoading: true, error: null })
    
    try {
      const { data, error } = await supabase
        .from('market_data')
        .select('*')
        .eq('market_type', get().selectedMarket)
        .order('market_cap', { ascending: false })
        .limit(50)
      
      if (error) throw error
      
      set({ marketData: data || [], isLoading: false })
    } catch (error) {
      set({ error: (error as Error).message, isLoading: false })
    }
  },

  setSelectedMarket: (market) => {
    set({ selectedMarket: market })
    get().fetchMarketData()
  },

  subscribeToRealTimeUpdates: () => {
    const channel = supabase
      .channel('market_data_changes')
      .on(
        'postgres_changes',
        {
          event: '*',
          schema: 'public',
          table: 'market_data',
        },
        (payload) => {
          const currentData = get().marketData
          const updatedData = currentData.map(item => 
            item.id === payload.new.id ? payload.new as MarketData : item
          )
          set({ marketData: updatedData })
        }
      )
      .subscribe()

    return () => {
      supabase.removeChannel(channel)
    }
  },
}))