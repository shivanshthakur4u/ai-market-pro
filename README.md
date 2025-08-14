# AI-Powered Market Analysis Platform

A comprehensive, enterprise-grade market analysis platform that provides real-time data, AI predictions, and portfolio management for crypto, global stocks, and Indian markets.

## 🚀 Features

### Real-Time Market Data
- **Crypto**: Live prices from CoinGecko API
- **Global Stocks**: Real-time data from Alpha Vantage
- **Indian Markets**: NSE/BSE data via Yahoo Finance
- **WebSocket**: Real-time price updates

### AI-Powered Predictions
- **Self-Learning Models**: TensorFlow.js neural networks that improve over time
- **Multi-Layer Analysis**: Technical indicators, sentiment, and market trends
- **Confidence Scoring**: AI confidence levels for each prediction
- **Performance Tracking**: Automatic accuracy measurement and model retraining

### Sentiment Analysis
- **Multi-Source**: Twitter, Reddit, and financial news
- **FinBERT Integration**: Hugging Face financial sentiment models
- **Real-Time Scoring**: Live sentiment updates every 15 minutes
- **Source Attribution**: Track sentiment sources and influence

### Advanced Features
- **Portfolio Tracking**: Real-time P&L and performance metrics
- **Smart Alerts**: Price alerts with multiple notification channels
- **Admin Dashboard**: Comprehensive system monitoring and management
- **User Authentication**: Secure Supabase-based auth with role management

## 🛠 Tech Stack

### Frontend
- **Next.js 14**: React framework with App Router
- **TypeScript**: Type-safe development
- **Tailwind CSS**: Utility-first styling
- **Framer Motion**: Smooth animations
- **Zustand**: State management
- **Recharts**: Financial data visualization

### Backend & Database
- **Supabase**: PostgreSQL database with real-time features
- **Node.js**: Server-side runtime
- **TensorFlow.js**: AI/ML models
- **WebSockets**: Real-time data streaming

### APIs & Services
- **CoinGecko**: Cryptocurrency data
- **Alpha Vantage**: Global stock data
- **Yahoo Finance**: Indian stock data
- **Hugging Face**: AI sentiment analysis
- **NewsAPI**: Financial news aggregation
- **Twitter/Reddit APIs**: Social sentiment

### AI/ML
- **Neural Networks**: Multi-layer prediction models
- **Technical Analysis**: RSI, MACD, Bollinger Bands
- **Sentiment Analysis**: FinBERT and VADER
- **Self-Learning**: Automatic model retraining

## 📋 Setup Instructions

### 1. Environment Variables

Create a `.env.local` file with the following variables:

```env
# Supabase Configuration
NEXT_PUBLIC_SUPABASE_URL=your_supabase_project_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key
SUPABASE_SERVICE_ROLE_KEY=your_supabase_service_role_key

# Market Data APIs (Free)
COINGECKO_API_KEY=your_coingecko_api_key
ALPHA_VANTAGE_API_KEY=your_alpha_vantage_api_key
NEWS_API_KEY=your_news_api_key

# AI/ML APIs
OPENAI_API_KEY=your_openai_api_key
HUGGING_FACE_API_KEY=your_hugging_face_api_key

# Social Media APIs
TWITTER_BEARER_TOKEN=your_twitter_bearer_token
REDDIT_CLIENT_ID=your_reddit_client_id
REDDIT_CLIENT_SECRET=your_reddit_client_secret

# Email Configuration
SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
SMTP_USER=your_email@gmail.com
SMTP_PASS=your_app_password

# Firebase for Push Notifications
FIREBASE_PROJECT_ID=your_firebase_project_id
FIREBASE_PRIVATE_KEY=your_firebase_private_key
FIREBASE_CLIENT_EMAIL=your_firebase_client_email
```

### 2. API Keys Setup

#### Free APIs (No Cost)
1. **CoinGecko**: Sign up at [coingecko.com](https://coingecko.com/en/api) for free crypto data
2. **Alpha Vantage**: Get free API key at [alphavantage.co](https://www.alphavantage.co/support/#api-key)
3. **NewsAPI**: Free tier at [newsapi.org](https://newsapi.org/)
4. **Hugging Face**: Free API at [huggingface.co](https://huggingface.co/settings/tokens)

#### Social Media APIs
1. **Twitter API**: Apply for free access at [developer.twitter.com](https://developer.twitter.com/)
2. **Reddit API**: Create app at [reddit.com/prefs/apps](https://www.reddit.com/prefs/apps)

#### Email & Notifications
1. **Gmail SMTP**: Use app passwords for Gmail
2. **Firebase**: Free tier for push notifications

### 3. Supabase Database Setup

1. Create a new Supabase project
2. Run the following SQL to create tables:

```sql
-- Users table
CREATE TABLE users (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  email TEXT UNIQUE NOT NULL,
  full_name TEXT,
  avatar_url TEXT,
  role TEXT DEFAULT 'user' CHECK (role IN ('user', 'admin')),
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Market data table
CREATE TABLE market_data (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  symbol TEXT NOT NULL,
  market_type TEXT NOT NULL CHECK (market_type IN ('crypto', 'stock', 'indian_stock')),
  current_price DECIMAL NOT NULL,
  price_change_24h DECIMAL DEFAULT 0,
  price_change_percentage_24h DECIMAL DEFAULT 0,
  volume_24h BIGINT DEFAULT 0,
  market_cap BIGINT DEFAULT 0,
  sentiment_score DECIMAL DEFAULT 0.5,
  sentiment_sources JSONB DEFAULT '{}',
  technical_indicators JSONB DEFAULT '{}',
  news_sentiment JSONB DEFAULT '{}',
  social_sentiment JSONB DEFAULT '{}',
  updated_at TIMESTAMPTZ DEFAULT NOW(),
  UNIQUE(symbol, market_type)
);

-- Predictions table
CREATE TABLE predictions (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES users(id),
  symbol TEXT NOT NULL,
  market_type TEXT NOT NULL CHECK (market_type IN ('crypto', 'stock', 'indian_stock')),
  current_price DECIMAL NOT NULL,
  predicted_price DECIMAL NOT NULL,
  prediction_type TEXT NOT NULL CHECK (prediction_type IN ('bullish', 'bearish')),
  confidence_score DECIMAL NOT NULL,
  sentiment_score DECIMAL NOT NULL,
  timeframe TEXT NOT NULL,
  reasoning TEXT NOT NULL,
  target_price DECIMAL NOT NULL,
  stop_loss DECIMAL NOT NULL,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  expires_at TIMESTAMPTZ NOT NULL,
  actual_price DECIMAL,
  accuracy DECIMAL,
  status TEXT DEFAULT 'active' CHECK (status IN ('active', 'completed', 'expired')),
  model_version TEXT NOT NULL,
  features_used JSONB NOT NULL
);

-- Alerts table
CREATE TABLE alerts (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES users(id),
  symbol TEXT NOT NULL,
  market_type TEXT NOT NULL CHECK (market_type IN ('crypto', 'stock', 'indian_stock')),
  alert_type TEXT NOT NULL CHECK (alert_type IN ('price_above', 'price_below', 'prediction_trigger')),
  target_value DECIMAL NOT NULL,
  current_value DECIMAL NOT NULL,
  is_active BOOLEAN DEFAULT TRUE,
  notification_methods TEXT[] DEFAULT ARRAY['email'],
  created_at TIMESTAMPTZ DEFAULT NOW(),
  triggered_at TIMESTAMPTZ
);

-- Portfolios table
CREATE TABLE portfolios (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES users(id),
  symbol TEXT NOT NULL,
  market_type TEXT NOT NULL CHECK (market_type IN ('crypto', 'stock', 'indian_stock')),
  quantity DECIMAL NOT NULL,
  average_price DECIMAL NOT NULL,
  current_price DECIMAL NOT NULL,
  total_value DECIMAL NOT NULL,
  profit_loss DECIMAL NOT NULL,
  profit_loss_percentage DECIMAL NOT NULL,
  wallet_address TEXT,
  exchange TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Model performance table
CREATE TABLE model_performance (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  model_version TEXT NOT NULL,
  symbol TEXT NOT NULL,
  market_type TEXT NOT NULL CHECK (market_type IN ('crypto', 'stock', 'indian_stock')),
  accuracy_score DECIMAL NOT NULL,
  precision DECIMAL NOT NULL,
  recall DECIMAL NOT NULL,
  f1_score DECIMAL NOT NULL,
  total_predictions INTEGER NOT NULL,
  correct_predictions INTEGER NOT NULL,
  training_data_size INTEGER NOT NULL,
  features_importance JSONB NOT NULL,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Enable Row Level Security
ALTER TABLE users ENABLE ROW LEVEL SECURITY;
ALTER TABLE market_data ENABLE ROW LEVEL SECURITY;
ALTER TABLE predictions ENABLE ROW LEVEL SECURITY;
ALTER TABLE alerts ENABLE ROW LEVEL SECURITY;
ALTER TABLE portfolios ENABLE ROW LEVEL SECURITY;
ALTER TABLE model_performance ENABLE ROW LEVEL SECURITY;

-- RLS Policies
CREATE POLICY "Users can read own data" ON users FOR SELECT USING (auth.uid() = id);
CREATE POLICY "Allow authenticated users to insert their own user data" ON users FOR INSERT WITH CHECK (auth.uid() = id);
CREATE POLICY "Users can update own data" ON users FOR UPDATE USING (auth.uid() = id);
CREATE POLICY "Market data is readable by all" ON market_data FOR SELECT TO authenticated USING (true);
CREATE POLICY "Users can manage own predictions" ON predictions FOR ALL USING (auth.uid() = user_id);
CREATE POLICY "Users can manage own alerts" ON alerts FOR ALL USING (auth.uid() = user_id);
CREATE POLICY "Users can manage own portfolio" ON portfolios FOR ALL USING (auth.uid() = user_id);
CREATE POLICY "Admins can read model performance" ON model_performance FOR SELECT TO authenticated USING (
  EXISTS (SELECT 1 FROM users WHERE users.id = auth.uid() AND users.role = 'admin')
);
```

### 4. Installation & Running

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Access the application
# Main App: http://localhost:3000
# Admin Panel: http://localhost:3000/admin
```

### 5. Admin Access

To create an admin user:

1. Sign up normally through the app
2. In Supabase dashboard, update the user's role:
```sql
UPDATE users SET role = 'admin' WHERE email = 'your-email@example.com';
```

## 🔧 Key Features Explained

### Self-Learning AI Model

The AI model automatically improves over time by:
1. **Tracking Predictions**: Every prediction is logged with timestamp and target
2. **Evaluating Results**: Comparing predicted vs actual outcomes
3. **Retraining Models**: Using new data to improve accuracy
4. **Performance Metrics**: Calculating precision, recall, and F1 scores

### Real-Time Data Pipeline

1. **Market Data**: Updates every 5 minutes from multiple APIs
2. **Sentiment Analysis**: Refreshes every 15 minutes from social media and news
3. **AI Predictions**: Generated hourly for top symbols
4. **Alert Monitoring**: Checked every minute for trigger conditions
5. **Portfolio Updates**: Values updated every 10 minutes

### Multi-Source Sentiment Analysis

- **News Sentiment**: Financial news analysis using FinBERT
- **Social Media**: Twitter and Reddit sentiment tracking
- **Weighted Scoring**: News weighted 60%, social media 40%
- **Source Attribution**: Track which sources influence sentiment

## 📊 API Endpoints

### Market Data
- `GET /api/market-data?marketType=crypto` - Get market data
- `POST /api/market-data` - Refresh market data

### Predictions
- `GET /api/predictions?symbol=BTC` - Get predictions
- `POST /api/predictions` - Generate new prediction

### Sentiment
- `GET /api/sentiment?symbol=BTC` - Get sentiment analysis

## 🚀 Deployment

### Vercel Deployment
```bash
# Deploy to Vercel
vercel --prod

# Set environment variables in Vercel dashboard
```

### Environment Setup
1. Add all environment variables to Vercel
2. Configure Supabase connection
3. Set up domain and SSL

## 📈 Performance & Scaling

### Optimization Features
- **Caching**: Redis for API response caching
- **Rate Limiting**: API request throttling
- **Database Indexing**: Optimized queries
- **Real-time Updates**: WebSocket connections
- **Background Jobs**: Scheduled data updates

### Monitoring
- **Prediction Accuracy**: Track model performance
- **API Response Times**: Monitor data fetching
- **User Analytics**: Track engagement metrics
- **Error Logging**: Comprehensive error tracking

## 🔒 Security

- **Authentication**: Supabase Auth with JWT
- **Authorization**: Role-based access control
- **Data Encryption**: HTTPS and database encryption
- **API Security**: Rate limiting and input validation
- **Privacy**: GDPR compliant data handling

## 📱 Mobile App (Future)

The platform is designed for React Native mobile app development with:
- **Shared API**: Same backend for web and mobile
- **Push Notifications**: Firebase Cloud Messaging
- **Offline Support**: Local data caching
- **Native Features**: Biometric authentication

## 🤝 Contributing

1. Fork the repository
2. Create feature branch (`git checkout -b feature/amazing-feature`)
3. Commit changes (`git commit -m 'Add amazing feature'`)
4. Push to branch (`git push origin feature/amazing-feature`)
5. Open Pull Request

## 📄 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 🆘 Support

For support and questions:
- Email: support@marketai.com
- Documentation: [docs.marketai.com](https://docs.marketai.com)
- Issues: GitHub Issues page

---

**Built with ❤️ for the future of AI-powered financial analysis**