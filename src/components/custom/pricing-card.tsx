'use client';

import { Check, Sparkles } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import type { Plan } from '@/lib/plans';

interface PricingCardProps {
  plan: Plan;
  onSelect: (planId: string) => void;
}

export function PricingCard({ plan, onSelect }: PricingCardProps) {
  return (
    <Card
      className={`relative overflow-hidden transition-all duration-300 hover:scale-105 hover:shadow-2xl ${
        plan.recommended ? 'border-2 border-purple-500 shadow-xl' : ''
      }`}
    >
      {plan.recommended && (
        <div className="absolute top-0 right-0 bg-gradient-to-r from-purple-500 to-pink-500 text-white px-4 py-1 text-sm font-bold rounded-bl-lg flex items-center gap-1">
          <Sparkles className="w-4 h-4" />
          MÁS POPULAR
        </div>
      )}

      <div className="p-6 space-y-6">
        {/* Header */}
        <div className="space-y-2">
          <h3 className="text-2xl font-bold text-gray-900 dark:text-gray-100">
            {plan.name}
          </h3>
          <div className="flex items-baseline gap-2">
            <span className="text-5xl font-extrabold bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
              ${plan.price}
            </span>
            <span className="text-gray-600 dark:text-gray-400">/ {plan.duration}</span>
          </div>
        </div>

        {/* Features */}
        <ul className="space-y-3">
          {plan.features.map((feature, index) => (
            <li key={index} className="flex items-start gap-3">
              <div className={`mt-0.5 rounded-full p-1 bg-gradient-to-r ${plan.color}`}>
                <Check className="w-4 h-4 text-white" />
              </div>
              <span className="text-sm text-gray-700 dark:text-gray-300 flex-1">
                {feature}
              </span>
            </li>
          ))}
        </ul>

        {/* CTA Button */}
        <Button
          onClick={() => onSelect(plan.id)}
          className={`w-full h-12 text-base font-semibold bg-gradient-to-r ${plan.color} hover:opacity-90 transition-all duration-300 shadow-lg hover:shadow-xl`}
        >
          Comenzar Ahora
        </Button>

        {plan.recommended && (
          <p className="text-xs text-center text-gray-500 dark:text-gray-400">
            ⚡ Oferta especial: 20% de descuento este mes
          </p>
        )}
      </div>
    </Card>
  );
}
