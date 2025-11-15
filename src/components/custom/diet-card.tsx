'use client';

import { Clock, Flame, TrendingDown, Utensils } from 'lucide-react';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import type { DietPlan } from '@/lib/plans';

interface DietCardProps {
  diet: DietPlan;
  onSelect: (dietId: string) => void;
}

export function DietCard({ diet, onSelect }: DietCardProps) {
  const getLevelColor = (level: string) => {
    switch (level) {
      case 'Intensivo':
        return 'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400';
      case 'Moderado':
        return 'bg-orange-100 text-orange-700 dark:bg-orange-900/30 dark:text-orange-400';
      case 'Suave':
        return 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400';
      default:
        return 'bg-gray-100 text-gray-700 dark:bg-gray-800 dark:text-gray-400';
    }
  };

  return (
    <Card className="overflow-hidden hover:shadow-xl transition-all duration-300 hover:scale-[1.02]">
      <div className="p-6 space-y-4">
        {/* Header */}
        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <h3 className="text-2xl font-bold text-gray-900 dark:text-gray-100">
              {diet.name}
            </h3>
            <span className={`px-3 py-1 rounded-full text-xs font-semibold ${getLevelColor(diet.level)}`}>
              {diet.level}
            </span>
          </div>
          <p className="text-sm text-gray-600 dark:text-gray-400 flex items-center gap-2">
            <TrendingDown className="w-4 h-4" />
            {diet.goal}
          </p>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 gap-4">
          <div className="flex items-center gap-2 p-3 bg-gradient-to-br from-orange-50 to-red-50 dark:from-orange-950/30 dark:to-red-950/30 rounded-lg">
            <Flame className="w-5 h-5 text-orange-600 dark:text-orange-400" />
            <div>
              <p className="text-xs text-gray-600 dark:text-gray-400">Calorías</p>
              <p className="text-lg font-bold text-gray-900 dark:text-gray-100">
                {diet.calories}
              </p>
            </div>
          </div>
          <div className="flex items-center gap-2 p-3 bg-gradient-to-br from-purple-50 to-pink-50 dark:from-purple-950/30 dark:to-pink-950/30 rounded-lg">
            <Utensils className="w-5 h-5 text-purple-600 dark:text-purple-400" />
            <div>
              <p className="text-xs text-gray-600 dark:text-gray-400">Comidas</p>
              <p className="text-lg font-bold text-gray-900 dark:text-gray-100">
                {diet.meals.length}
              </p>
            </div>
          </div>
        </div>

        {/* Meals Preview */}
        <div className="space-y-2">
          <p className="text-sm font-semibold text-gray-700 dark:text-gray-300">
            Plan del día:
          </p>
          <div className="space-y-2">
            {diet.meals.slice(0, 3).map((meal, index) => (
              <div
                key={index}
                className="flex items-center gap-3 p-2 bg-gray-50 dark:bg-gray-800/50 rounded-lg"
              >
                <Clock className="w-4 h-4 text-gray-500" />
                <div className="flex-1">
                  <p className="text-xs font-medium text-gray-900 dark:text-gray-100">
                    {meal.time} - {meal.name}
                  </p>
                  <p className="text-xs text-gray-500 dark:text-gray-400">
                    {meal.calories} cal
                  </p>
                </div>
              </div>
            ))}
            {diet.meals.length > 3 && (
              <p className="text-xs text-center text-gray-500 dark:text-gray-400">
                +{diet.meals.length - 3} comidas más
              </p>
            )}
          </div>
        </div>

        {/* CTA */}
        <Button
          onClick={() => onSelect(diet.id)}
          className="w-full bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 transition-all duration-300"
        >
          Ver Plan Completo
        </Button>
      </div>
    </Card>
  );
}
