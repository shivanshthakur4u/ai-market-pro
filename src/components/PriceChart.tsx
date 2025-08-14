'use client'

import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts'
import { motion } from 'framer-motion'

const mockData = [
  { time: '00:00', price: 42000, predicted: 42500 },
  { time: '04:00', price: 41800, predicted: 42200 },
  { time: '08:00', price: 42500, predicted: 42800 },
  { time: '12:00', price: 43200, predicted: 43500 },
  { time: '16:00', price: 42900, predicted: 43200 },
  { time: '20:00', price: 43800, predicted: 44100 },
  { time: '24:00', price: 44200, predicted: 44500 },
]

export default function PriceChart() {
  return (
    <motion.div
      className="w-full h-80"
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.5 }}
    >
      <ResponsiveContainer width="100%" height="100%">
        <LineChart data={mockData}>
          <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
          <XAxis 
            dataKey="time" 
            stroke="#9CA3AF"
            fontSize={12}
          />
          <YAxis 
            stroke="#9CA3AF"
            fontSize={12}
            domain={['dataMin - 500', 'dataMax + 500']}
          />
          <Tooltip 
            contentStyle={{
              backgroundColor: '#1F2937',
              border: '1px solid #374151',
              borderRadius: '8px',
              color: '#F9FAFB'
            }}
          />
          <Line 
            type="monotone" 
            dataKey="price" 
            stroke="#3B82F6" 
            strokeWidth={2}
            dot={{ fill: '#3B82F6', strokeWidth: 2, r: 4 }}
            name="Actual Price"
          />
          <Line 
            type="monotone" 
            dataKey="predicted" 
            stroke="#10B981" 
            strokeWidth={2}
            strokeDasharray="5 5"
            dot={{ fill: '#10B981', strokeWidth: 2, r: 4 }}
            name="AI Prediction"
          />
        </LineChart>
      </ResponsiveContainer>
    </motion.div>
  )
}