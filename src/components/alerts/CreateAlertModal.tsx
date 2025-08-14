'use client'

import { useState } from 'react'
import { Dialog, Transition } from '@headlessui/react'
import { Fragment } from 'react'
import { XMarkIcon } from '@heroicons/react/24/outline'
import { useAuthStore } from '@/store/authStore'
import { supabase } from '@/lib/supabase'
import { toast } from 'react-hot-toast'

interface CreateAlertModalProps {
  isOpen: boolean
  onClose: () => void
  symbol?: string
  currentPrice?: number
  marketType?: string
}

export default function CreateAlertModal({ 
  isOpen, 
  onClose, 
  symbol = '', 
  currentPrice = 0,
  marketType = 'crypto'
}: CreateAlertModalProps) {
  const { user } = useAuthStore()
  const [formData, setFormData] = useState({
    symbol: symbol,
    marketType: marketType,
    alertType: 'price_above' as 'price_above' | 'price_below' | 'prediction_trigger',
    targetValue: currentPrice,
    notificationMethods: ['email', 'push'] as string[]
  })
  const [isLoading, setIsLoading] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!user) return

    setIsLoading(true)
    try {
      const { error } = await supabase.from('alerts').insert({
        user_id: user.id,
        symbol: formData.symbol.toUpperCase(),
        market_type: formData.marketType,
        alert_type: formData.alertType,
        target_value: formData.targetValue,
        current_value: currentPrice,
        is_active: true,
        notification_methods: formData.notificationMethods
      })

      if (error) throw error

      toast.success('Alert created successfully!')
      onClose()
      
      // Reset form
      setFormData({
        symbol: '',
        marketType: 'crypto',
        alertType: 'price_above',
        targetValue: 0,
        notificationMethods: ['email', 'push']
      })
    } catch (error) {
      toast.error('Failed to create alert')
      console.error('Error creating alert:', error)
    } finally {
      setIsLoading(false)
    }
  }

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: name === 'targetValue' ? parseFloat(value) || 0 : value
    }))
  }

  const handleNotificationMethodChange = (method: string) => {
    setFormData(prev => ({
      ...prev,
      notificationMethods: prev.notificationMethods.includes(method)
        ? prev.notificationMethods.filter(m => m !== method)
        : [...prev.notificationMethods, method]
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
                    Create Price Alert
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

                  <div>
                    <label className="block text-sm font-medium text-slate-300 mb-2">
                      Alert Type
                    </label>
                    <select
                      name="alertType"
                      value={formData.alertType}
                      onChange={handleInputChange}
                      className="w-full px-4 py-3 bg-slate-800 border border-slate-600 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    >
                      <option value="price_above">Price Above</option>
                      <option value="price_below">Price Below</option>
                      <option value="prediction_trigger">AI Prediction Trigger</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-slate-300 mb-2">
                      Target Price ($)
                    </label>
                    <input
                      type="number"
                      name="targetValue"
                      value={formData.targetValue}
                      onChange={handleInputChange}
                      step="0.01"
                      min="0"
                      required
                      className="w-full px-4 py-3 bg-slate-800 border border-slate-600 rounded-lg text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      placeholder="Enter target price"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-slate-300 mb-3">
                      Notification Methods
                    </label>
                    <div className="space-y-2">
                      {[
                        { id: 'email', label: 'Email Notification' },
                        { id: 'push', label: 'Push Notification' },
                        { id: 'sms', label: 'SMS (Premium)' }
                      ].map((method) => (
                        <label key={method.id} className="flex items-center">
                          <input
                            type="checkbox"
                            checked={formData.notificationMethods.includes(method.id)}
                            onChange={() => handleNotificationMethodChange(method.id)}
                            className="rounded border-slate-600 bg-slate-800 text-blue-600 focus:ring-blue-500 focus:ring-offset-slate-900"
                          />
                          <span className="ml-2 text-sm text-slate-300">{method.label}</span>
                        </label>
                      ))}
                    </div>
                  </div>

                  <button
                    type="submit"
                    disabled={isLoading}
                    className="w-full bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white font-semibold py-3 px-4 rounded-lg transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    {isLoading ? 'Creating Alert...' : 'Create Alert'}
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