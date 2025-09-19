import React, { useState } from 'react'
import { Check, Star, Zap, Shield, Clock } from 'lucide-react'
import Card from './ui/Card'
import Button from './ui/Button'

const PricingPanel = () => {
  const [billingCycle, setBillingCycle] = useState('monthly')

  const plans = [
    {
      id: 'free',
      name: 'Free',
      price: 0,
      description: 'Perfect for casual monitoring',
      features: [
        '5 alerts per day',
        'Basic email notifications',
        'Dashboard access',
        'Community support'
      ],
      limitations: [
        'Limited alert history',
        'No whale tracking',
        'No advanced analytics'
      ],
      cta: 'Current Plan',
      popular: false
    },
    {
      id: 'pro',
      name: 'Pro',
      price: billingCycle === 'monthly' ? 10 : 96,
      description: 'For serious PENGU traders',
      features: [
        'Unlimited real-time alerts',
        'All notification channels',
        'Whale movement tracking',
        'Watchlist management',
        'Historical data access',
        'Priority support'
      ],
      limitations: [],
      cta: 'Upgrade to Pro',
      popular: true
    },
    {
      id: 'premium',
      name: 'Premium',
      price: billingCycle === 'monthly' ? 30 : 288,
      description: 'Advanced analytics and insights',
      features: [
        'Everything in Pro',
        'Advanced analytics dashboard',
        'On-chain cross-verification',
        'API access',
        'Custom alert rules',
        'White-label options',
        'Dedicated support'
      ],
      limitations: [],
      cta: 'Upgrade to Premium',
      popular: false
    }
  ]

  const getPlanIcon = (planId) => {
    switch (planId) {
      case 'free':
        return <Clock className="h-6 w-6 text-neutral-500" />
      case 'pro':
        return <Zap className="h-6 w-6 text-pengu-green" />
      case 'premium':
        return <Star className="h-6 w-6 text-accent" />
      default:
        return null
    }
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="text-center">
        <h1 className="text-2xl md:text-3xl font-bold">Choose Your Plan</h1>
        <p className="text-neutral-500 mt-2">Never miss a big PENGU trade with our real-time alerts</p>
      </div>

      {/* Billing Toggle */}
      <div className="flex justify-center">
        <div className="bg-surface rounded-lg p-1 flex">
          <button
            onClick={() => setBillingCycle('monthly')}
            className={`px-4 py-2 rounded-md text-sm font-medium transition-colors ${
              billingCycle === 'monthly'
                ? 'bg-pengu-green text-black'
                : 'text-neutral-400 hover:text-neutral-100'
            }`}
          >
            Monthly
          </button>
          <button
            onClick={() => setBillingCycle('yearly')}
            className={`px-4 py-2 rounded-md text-sm font-medium transition-colors relative ${
              billingCycle === 'yearly'
                ? 'bg-pengu-green text-black'
                : 'text-neutral-400 hover:text-neutral-100'
            }`}
          >
            Yearly
            <span className="absolute -top-2 -right-2 bg-accent text-black text-xs px-1.5 py-0.5 rounded-full font-bold">
              20% OFF
            </span>
          </button>
        </div>
      </div>

      {/* Pricing Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-6xl mx-auto">
        {plans.map((plan) => (
          <Card
            key={plan.id}
            className={`p-6 relative ${
              plan.popular 
                ? 'border-2 border-pengu-green ring-1 ring-pengu-green/20' 
                : 'border border-neutral-500/20'
            }`}
          >
            {plan.popular && (
              <div className="absolute -top-3 left-1/2 transform -translate-x-1/2">
                <span className="bg-pengu-green text-black px-3 py-1 rounded-full text-xs font-bold">
                  MOST POPULAR
                </span>
              </div>
            )}
            
            <div className="text-center mb-6">
              <div className="flex items-center justify-center mb-3">
                {getPlanIcon(plan.id)}
              </div>
              <h3 className="text-xl font-bold mb-2">{plan.name}</h3>
              <p className="text-neutral-500 text-sm mb-4">{plan.description}</p>
              <div className="mb-4">
                <span className="text-3xl font-bold">${plan.price}</span>
                <span className="text-neutral-500 text-sm">
                  /{billingCycle === 'monthly' ? 'month' : 'year'}
                </span>
              </div>
            </div>

            <div className="space-y-3 mb-6">
              {plan.features.map((feature, index) => (
                <div key={index} className="flex items-center space-x-3">
                  <Check className="h-4 w-4 text-pengu-green flex-shrink-0" />
                  <span className="text-sm">{feature}</span>
                </div>
              ))}
              
              {plan.limitations.map((limitation, index) => (
                <div key={index} className="flex items-center space-x-3 opacity-50">
                  <div className="h-4 w-4 flex-shrink-0" />
                  <span className="text-sm line-through">{limitation}</span>
                </div>
              ))}
            </div>

            <Button
              variant={plan.id === 'free' ? 'outline' : 'primary'}
              className="w-full"
              disabled={plan.id === 'free'}
            >
              {plan.cta}
            </Button>
          </Card>
        ))}
      </div>

      {/* Features Comparison */}
      <Card className="p-6 max-w-4xl mx-auto">
        <h3 className="text-lg font-semibold mb-6 text-center">Feature Comparison</h3>
        
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-neutral-500/20">
                <th className="text-left py-3 text-sm font-medium text-neutral-500">Feature</th>
                <th className="text-center py-3 text-sm font-medium text-neutral-500">Free</th>
                <th className="text-center py-3 text-sm font-medium text-neutral-500">Pro</th>
                <th className="text-center py-3 text-sm font-medium text-neutral-500">Premium</th>
              </tr>
            </thead>
            <tbody className="space-y-2">
              {[
                { feature: 'Daily Alerts', free: '5', pro: 'Unlimited', premium: 'Unlimited' },
                { feature: 'Real-time Notifications', free: false, pro: true, premium: true },
                { feature: 'Whale Tracking', free: false, pro: true, premium: true },
                { feature: 'Historical Data', free: '7 days', pro: '90 days', premium: 'Unlimited' },
                { feature: 'API Access', free: false, pro: false, premium: true },
                { feature: 'Custom Alert Rules', free: false, pro: false, premium: true },
                { feature: 'Support', free: 'Community', pro: 'Priority', premium: 'Dedicated' }
              ].map((row, index) => (
                <tr key={index} className="border-b border-neutral-500/10">
                  <td className="py-3 text-sm font-medium">{row.feature}</td>
                  <td className="py-3 text-center text-sm">
                    {typeof row.free === 'boolean' ? (
                      row.free ? <Check className="h-4 w-4 text-pengu-green mx-auto" /> : '—'
                    ) : (
                      row.free
                    )}
                  </td>
                  <td className="py-3 text-center text-sm">
                    {typeof row.pro === 'boolean' ? (
                      row.pro ? <Check className="h-4 w-4 text-pengu-green mx-auto" /> : '—'
                    ) : (
                      row.pro
                    )}
                  </td>
                  <td className="py-3 text-center text-sm">
                    {typeof row.premium === 'boolean' ? (
                      row.premium ? <Check className="h-4 w-4 text-pengu-green mx-auto" /> : '—'
                    ) : (
                      row.premium
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>

      {/* FAQ Section */}
      <Card className="p-6 max-w-4xl mx-auto">
        <h3 className="text-lg font-semibold mb-6 text-center">Frequently Asked Questions</h3>
        
        <div className="space-y-4">
          {[
            {
              q: "How accurate are the alerts?",
              a: "Our alerts are sourced directly from exchange APIs and blockchain data, ensuring 99.9% accuracy for all trade notifications."
            },
            {
              q: "Can I change my plan anytime?",
              a: "Yes, you can upgrade or downgrade your plan at any time. Changes take effect immediately."
            },
            {
              q: "What exchanges do you monitor?",
              a: "We monitor all major centralized exchanges including Binance, Coinbase, Kraken, Bybit, and more."
            },
            {
              q: "Is there a free trial for paid plans?",
              a: "Yes, all paid plans come with a 7-day free trial. No credit card required."
            }
          ].map((faq, index) => (
            <div key={index} className="border-b border-neutral-500/10 pb-4 last:border-b-0">
              <h4 className="font-medium mb-2">{faq.q}</h4>
              <p className="text-sm text-neutral-500">{faq.a}</p>
            </div>
          ))}
        </div>
      </Card>
    </div>
  )
}

export default PricingPanel