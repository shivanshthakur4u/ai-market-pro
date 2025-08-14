import { createClient } from '@supabase/supabase-js'

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || 'https://xyzcompany.supabase.co'
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Inh5emNvbXBhbnkiLCJyb2xlIjoiYW5vbiIsImlhdCI6MTY0NjkxNzY4OCwiZXhwIjoxOTYyNDkzNjg4fQ.LqfqN_pQfQ8L8L8L8L8L8L8L8L8L8L8L8L8L8L8L8L8'

export const supabase = createClient(supabaseUrl, supabaseAnonKey)

export type Database = {
  public: {
    Tables: {
      users: {
        Row: {
          id: string
          email: string
          full_name: string | null
          avatar_url: string | null
          role: 'user' | 'admin'
          created_at: string
          updated_at: string
        }
        Insert: {
          id: string
          email: string
          full_name?: string | null
          avatar_url?: string | null
          role?: 'user' | 'admin'
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: string
          email?: string
          full_name?: string | null
          avatar_url?: string | null
          role?: 'user' | 'admin'
          created_at?: string
          updated_at?: string
        }
      }
      market_data: {
        Row: {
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
        Insert: {
          id?: string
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
          updated_at?: string
        }
        Update: {
          id?: string
          symbol?: string
          market_type?: 'crypto' | 'stock' | 'indian_stock'
          current_price?: number
          price_change_24h?: number
          price_change_percentage_24h?: number
          volume_24h?: number
          market_cap?: number
          sentiment_score?: number
          sentiment_sources?: any
          technical_indicators?: any
          news_sentiment?: any
          social_sentiment?: any
          updated_at?: string
        }
      }
      predictions: {
        Row: {
          id: string
          user_id: string
          symbol: string
          market_type: 'crypto' | 'stock' | 'indian_stock'
          current_price: number
          predicted_price: number
          prediction_type: 'bullish' | 'bearish'
          confidence_score: number
          sentiment_score: number
          timeframe: string
          reasoning: string
          target_price: number
          stop_loss: number
          created_at: string
          expires_at: string
          actual_price: number | null
          accuracy: number | null
          status: 'active' | 'completed' | 'expired'
          model_version: string
          features_used: any
        }
        Insert: {
          id?: string
          user_id: string
          symbol: string
          market_type: 'crypto' | 'stock' | 'indian_stock'
          current_price: number
          predicted_price: number
          prediction_type: 'bullish' | 'bearish'
          confidence_score: number
          sentiment_score: number
          timeframe: string
          reasoning: string
          target_price: number
          stop_loss: number
          created_at?: string
          expires_at: string
          actual_price?: number | null
          accuracy?: number | null
          status?: 'active' | 'completed' | 'expired'
          model_version: string
          features_used: any
        }
        Update: {
          id?: string
          user_id?: string
          symbol?: string
          market_type?: 'crypto' | 'stock' | 'indian_stock'
          current_price?: number
          predicted_price?: number
          prediction_type?: 'bullish' | 'bearish'
          confidence_score?: number
          sentiment_score?: number
          timeframe?: string
          reasoning?: string
          target_price?: number
          stop_loss?: number
          created_at?: string
          expires_at?: string
          actual_price?: number | null
          accuracy?: number | null
          status?: 'active' | 'completed' | 'expired'
          model_version?: string
          features_used?: any
        }
      }
      alerts: {
        Row: {
          id: string
          user_id: string
          symbol: string
          market_type: 'crypto' | 'stock' | 'indian_stock'
          alert_type: 'price_above' | 'price_below' | 'prediction_trigger'
          target_value: number
          current_value: number
          is_active: boolean
          notification_methods: string[]
          created_at: string
          triggered_at: string | null
        }
        Insert: {
          id?: string
          user_id: string
          symbol: string
          market_type: 'crypto' | 'stock' | 'indian_stock'
          alert_type: 'price_above' | 'price_below' | 'prediction_trigger'
          target_value: number
          current_value: number
          is_active?: boolean
          notification_methods: string[]
          created_at?: string
          triggered_at?: string | null
        }
        Update: {
          id?: string
          user_id?: string
          symbol?: string
          market_type?: 'crypto' | 'stock' | 'indian_stock'
          alert_type?: 'price_above' | 'price_below' | 'prediction_trigger'
          target_value?: number
          current_value?: number
          is_active?: boolean
          notification_methods?: string[]
          created_at?: string
          triggered_at?: string | null
        }
      }
      portfolios: {
        Row: {
          id: string
          user_id: string
          symbol: string
          market_type: 'crypto' | 'stock' | 'indian_stock'
          quantity: number
          average_price: number
          current_price: number
          total_value: number
          profit_loss: number
          profit_loss_percentage: number
          wallet_address: string | null
          exchange: string | null
          created_at: string
          updated_at: string
        }
        Insert: {
          id?: string
          user_id: string
          symbol: string
          market_type: 'crypto' | 'stock' | 'indian_stock'
          quantity: number
          average_price: number
          current_price: number
          total_value: number
          profit_loss: number
          profit_loss_percentage: number
          wallet_address?: string | null
          exchange?: string | null
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: string
          user_id?: string
          symbol?: string
          market_type?: 'crypto' | 'stock' | 'indian_stock'
          quantity?: number
          average_price?: number
          current_price?: number
          total_value?: number
          profit_loss?: number
          profit_loss_percentage?: number
          wallet_address?: string | null
          exchange?: string | null
          created_at?: string
          updated_at?: string
        }
      }
      model_performance: {
        Row: {
          id: string
          model_version: string
          symbol: string
          market_type: 'crypto' | 'stock' | 'indian_stock'
          accuracy_score: number
          precision: number
          recall: number
          f1_score: number
          total_predictions: number
          correct_predictions: number
          training_data_size: number
          features_importance: any
          created_at: string
          updated_at: string
        }
        Insert: {
          id?: string
          model_version: string
          symbol: string
          market_type: 'crypto' | 'stock' | 'indian_stock'
          accuracy_score: number
          precision: number
          recall: number
          f1_score: number
          total_predictions: number
          correct_predictions: number
          training_data_size: number
          features_importance: any
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: string
          model_version?: string
          symbol?: string
          market_type?: 'crypto' | 'stock' | 'indian_stock'
          accuracy_score?: number
          precision?: number
          recall?: number
          f1_score?: number
          total_predictions?: number
          correct_predictions?: number
          training_data_size?: number
          features_importance?: any
          created_at?: string
          updated_at?: string
        }
      }
    }
  }
}