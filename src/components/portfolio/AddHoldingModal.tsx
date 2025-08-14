'use client'

import { useState } from 'react'
import { Dialog, Transition } from '@headlessui/react'
import { Fragment } from 'react'
import { XMarkIcon } from '@heroicons/react/24/outline'
import { useAuthStore } from '@/store/authStore'
import { supabase } from '@/lib/supabase'
import { toast } from 'react-hot-toast'

interface AddHoldingModalProps {
  isOpen: boolean
  onClose: () => void
  onHoldingAdded: () => void
}

export default function AddHoldingModal({ isOpen, onClose, onHoldingAdded }: AddHoldingModalProps) {
  const { user } = useAuthStore()
  const [formData, setFormData] = useState({
    symbol: '',
    marketType: 'crypto' as 'crypto' | 'stock' | 'indian_stock',
    quantity: 0,
    averagePrice: 0,
    exchange: '',
    walletAddress: ''
  })
  const [isLoading, setIsLoading] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!user) return

    setIsLoading(true)
    try {
      // Get current price for the asset
      const { data: marketData } = await supabase
        .from('market_data')
        .select('current_price')
        .eq('symbol', formData.symbol.toUpperCase())
        .eq('market_type', formData.marketType)
        .single()

      const currentPrice = marketData?.current_price || formData.averagePrice
      const totalValue = formData.quantity * currentPrice
      const profitLoss = totalValue - (formData.quantity * formData.averagePrice)
      const profitLossPercentage = ((currentPrice - formData.averagePrice) / formData.averagePrice) * 100

      const { error } = await supabase.from('portfolios').insert({
        user_id: user.id,
        symbol: formData.symbol.toUpperCase(),
        market_type: formData.marketType,
        quantity: formData.quantity,
        average_price: formData.averagePrice,
        current_price: currentPrice,
        total_value: totalValue,
        profit_loss: profitLoss,
        profit_loss_percentage: profitLossPercentage,
        exchange: formData.exchange || null,
        wallet_address: formData.walletAddress || null
      })

      if (error) throw error

      toast.success('Holding added successfully!')
      onHoldingAdded()
      onClose()
      
      // Reset form
      setFormData({
        symbol: '',
        marketType: 'crypto',
        quantity: 0,
        averagePrice: 0,
        exchange: '',
        walletAddress: ''
      })
    } catch (error) {
      toast.error('Failed to add holding')
      console.error('Error adding holding:', error)
    } finally {
      setIsLoading(false)
    }
  }

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: ['quantity', 'averagePrice'].includes(name) ? parseFloat(value) || 0 : value
    }))
  }

  return (
    <Transition appear show={isOpen} as={Fragment}>
      <Dialog as="div" className="relative z-50" onClose={onClose}>
        <Transition.Child
          as={Fragment}
          enter="ease-out duration-300"
          enterFrom="opacity-0"
          enterTo="opacity-100"
          leave="ease-in duration-200"
          leaveFrom="opacity-100"
          leaveTo="opacity-0"
        >
          <div className="fixed inset-0 bg-black/70 backdrop-blur-sm" />
        </Transition.Child>

        <div className="fixed inset-0 overflow-y-auto">
          <div className="flex min-h-full items-center justify-center p-4 text-center">
            <Transition.Child
              as={Fragment}
              enter="ease-out duration-300"
              enterFrom="opacity-0 scale-95"
              enterTo="opacity-100 scale-100"
              leave="ease-in duration-200"
              leaveFrom="opacity-100 scale-100"
              leaveTo="opacity-0 scale-95"
            >
              <Dialog.Panel className="w-full max-w-md transform overflow-hidden rounded-2xl bg-slate-900 border border-slate-700 p-8 text-left align-middle shadow-2xl transition-all">
                <div className="flex items-center justify-between mb-6">
                  <Dialog.Title className="text-2xl font-bold text-white">
                    Add Portfolio Holding
                  </Dialog.Title>
                  <button
                    onClick={onClose}
                    className="text-slate-400 hover:text-white transition-colors"
                  >
                    <XMarkIcon className="h-6 w-6" />
                  </button>
                </div>

                <form onSubmit={handleSubmit} className="space-y-6">
                  <div>
                    <label className="block text-sm font-medium text-slate-300 mb-2">
                      Symbol
                    </label>
                    <input
                      type="text"
                      name="symbol"
                      value={formData.symbol}
                      onChange={handleInputChange}
                      required
                      className="w-full px-4 py-3 bg-slate-800 border border-slate-600 rounded-lg text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent uppercase"
                      placeholder="e.g., BTC, AAPL, RELIANCE"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-slate-300 mb-2">
                      Market Type
                    </label>
                    <select
                      name="marketType"
                      value={formData.marketType}
                      onChange={handleInputChange}
                      className="w-full px-4 py-3 bg-slate-800 border border-slate-600 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    >
                      <option value="crypto">Cryptocurrency</option>
                      <option value="stock">Global Stock</option>
                      <option value="indian_stock">Indian Stock</option>
                    </select>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-slate-300 mb-2">
                        Quantity
                      </label>
                      <input
                        type="number"
                        name="quantity"
                        value={formData.quantity}
                        onChange={handleInputChange}
                        step="0.00000001"
                        min="0"
                        required
                        className="w-full px-4 py-3 bg-slate-800 border border-slate-600 rounded-lg text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                        placeholder="0.00"
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-slate-300 mb-2">
                        Average Price ($)
                      </label>
                      <input
                        type="number"
                        name="averagePrice"
                        value={formData.averagePrice}
                        onChange={handleInputChange}
                        step="0.01"
                        min="0"
                        required
                        className="w-full px-4 py-3 bg-slate-800 border border-slate-600 rounded-lg text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                        placeholder="0.00"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-slate-300 mb-2">
                      Exchange (Optional)
                    </label>
                    <input
                      type="text"
                      name="exchange"
                      value={formData.exchange}
                      onChange={handleInputChange}
                      className="w-full px-4 py-3 bg-slate-800 border border-slate-600 rounded-lg text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      placeholder="e.g., Binance, Coinbase, Zerodha"
                    />
                  </div>

                  {formData.marketType === 'crypto' && (
                    <div>
                      <label className="block text-sm font-medium text-slate-300 mb-2">
                        Wallet Address (Optional)
                      </label>
                      <input
                        type="text"
                        name="walletAddress"
                        value={formData.walletAddress}
                        onChange={handleInputChange}
                        className="w-full px-4 py-3 bg-slate-800 border border-slate-600 rounded-lg text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                        placeholder="0x..."
                      />
                    </div>
                  )}

                  <div className="bg-slate-800/50 rounded-lg p-4">
                    <h4 className="text-sm font-medium text-slate-300 mb-2">Investment Summary</h4>
                    <div className="space-y-1 text-sm text-slate-400">
                      <div className="flex justify-between">
                        <span>Total Investment:</span>
                        <span>${(formData.quantity * formData.averagePrice).toLocaleString()}</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Quantity:</span>
                        <span>{formData.quantity} {formData.symbol.toUpperCase()}</span>
                      </div>
                    </div>
                  </div>

                  <button
                    type="submit"
                    disabled={isLoading}
                    className="w-full bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white font-semibold py-3 px-4 rounded-lg transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    {isLoading ? 'Adding Holding...' : 'Add Holding'}
                  </button>
                </form>
              </Dialog.Panel>
            </Transition.Child>
          </div>
        </div>
      </Dialog>
    </Transition>
  )
}