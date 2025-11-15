'use client';

import { useState } from 'react';
import { Award, Calendar, Flame, Scale, TrendingDown, TrendingUp, Trophy, Utensils } from 'lucide-react';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';

export default function Dashboard() {
  const [currentWeight, setCurrentWeight] = useState(75);
  const targetWeight = 65;
  const startWeight = 85;
  const progress = ((startWeight - currentWeight) / (startWeight - targetWeight)) * 100;

  const weeklyData = [
    { day: 'Lun', weight: 77, calories: 1450 },
    { day: 'Mar', weight: 76.5, calories: 1500 },
    { day: 'Mié', weight: 76, calories: 1480 },
    { day: 'Jue', weight: 75.8, calories: 1520 },
    { day: 'Vie', weight: 75.5, calories: 1490 },
    { day: 'Sáb', weight: 75.2, calories: 1600 },
    { day: 'Dom', weight: 75, calories: 1550 },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-purple-50/30 via-white to-purple-50/30 dark:from-gray-950 dark:via-gray-900 dark:to-gray-950">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-gray-900 dark:text-gray-100 mb-2">
            Mi Progreso
          </h1>
          <p className="text-gray-600 dark:text-gray-400">
            ¡Vas excelente! Sigue así para alcanzar tu meta
          </p>
        </div>

        {/* Main Stats */}
        <div className="grid md:grid-cols-4 gap-6 mb-8">
          <Card className="p-6 bg-gradient-to-br from-purple-500 to-pink-500 text-white border-0">
            <div className="flex items-center justify-between mb-4">
              <Scale className="w-8 h-8" />
              <TrendingDown className="w-6 h-6" />
            </div>
            <p className="text-sm opacity-90 mb-1">Peso Actual</p>
            <p className="text-4xl font-bold">{currentWeight} kg</p>
          </Card>

          <Card className="p-6 bg-gradient-to-br from-orange-500 to-red-500 text-white border-0">
            <div className="flex items-center justify-between mb-4">
              <Trophy className="w-8 h-8" />
              <TrendingUp className="w-6 h-6" />
            </div>
            <p className="text-sm opacity-90 mb-1">Meta</p>
            <p className="text-4xl font-bold">{targetWeight} kg</p>
          </Card>

          <Card className="p-6 bg-gradient-to-br from-green-500 to-emerald-500 text-white border-0">
            <div className="flex items-center justify-between mb-4">
              <Award className="w-8 h-8" />
            </div>
            <p className="text-sm opacity-90 mb-1">Perdidos</p>
            <p className="text-4xl font-bold">{startWeight - currentWeight} kg</p>
          </Card>

          <Card className="p-6 bg-gradient-to-br from-blue-500 to-cyan-500 text-white border-0">
            <div className="flex items-center justify-between mb-4">
              <Flame className="w-8 h-8" />
            </div>
            <p className="text-sm opacity-90 mb-1">Racha</p>
            <p className="text-4xl font-bold">21 días</p>
          </Card>
        </div>

        {/* Progress Section */}
        <div className="grid lg:grid-cols-2 gap-8 mb-8">
          {/* Weight Progress */}
          <Card className="p-6">
            <h3 className="text-xl font-bold text-gray-900 dark:text-gray-100 mb-6">
              Progreso de Peso
            </h3>
            <div className="space-y-4">
              <div>
                <div className="flex justify-between text-sm mb-2">
                  <span className="text-gray-600 dark:text-gray-400">Progreso hacia tu meta</span>
                  <span className="font-bold text-purple-600 dark:text-purple-400">
                    {progress.toFixed(0)}%
                  </span>
                </div>
                <Progress value={progress} className="h-3" />
              </div>

              <div className="pt-4 space-y-3">
                <div className="flex justify-between items-center p-3 bg-gray-50 dark:bg-gray-800 rounded-lg">
                  <span className="text-sm text-gray-600 dark:text-gray-400">Peso Inicial</span>
                  <span className="font-bold text-gray-900 dark:text-gray-100">{startWeight} kg</span>
                </div>
                <div className="flex justify-between items-center p-3 bg-purple-50 dark:bg-purple-950/30 rounded-lg">
                  <span className="text-sm text-purple-600 dark:text-purple-400">Peso Actual</span>
                  <span className="font-bold text-purple-700 dark:text-purple-300">{currentWeight} kg</span>
                </div>
                <div className="flex justify-between items-center p-3 bg-green-50 dark:bg-green-950/30 rounded-lg">
                  <span className="text-sm text-green-600 dark:text-green-400">Meta</span>
                  <span className="font-bold text-green-700 dark:text-green-300">{targetWeight} kg</span>
                </div>
              </div>
            </div>
          </Card>

          {/* Weekly Chart */}
          <Card className="p-6">
            <h3 className="text-xl font-bold text-gray-900 dark:text-gray-100 mb-6">
              Última Semana
            </h3>
            <div className="space-y-3">
              {weeklyData.map((day, index) => (
                <div key={index} className="flex items-center gap-4">
                  <span className="text-sm font-medium text-gray-600 dark:text-gray-400 w-12">
                    {day.day}
                  </span>
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-1">
                      <Scale className="w-4 h-4 text-purple-600 dark:text-purple-400" />
                      <span className="text-sm font-bold text-gray-900 dark:text-gray-100">
                        {day.weight} kg
                      </span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Flame className="w-4 h-4 text-orange-600 dark:text-orange-400" />
                      <span className="text-xs text-gray-600 dark:text-gray-400">
                        {day.calories} cal
                      </span>
                    </div>
                  </div>
                  <div className="w-24 h-2 bg-gray-200 dark:bg-gray-700 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-gradient-to-r from-purple-500 to-pink-500"
                      style={{ width: `${((startWeight - day.weight) / (startWeight - targetWeight)) * 100}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </Card>
        </div>

        {/* Today's Plan */}
        <Card className="p-6">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-xl font-bold text-gray-900 dark:text-gray-100">
              Plan de Hoy
            </h3>
            <Button className="bg-gradient-to-r from-purple-600 to-pink-600">
              <Utensils className="w-4 h-4 mr-2" />
              Ver Recetas
            </Button>
          </div>

          <div className="grid md:grid-cols-3 gap-4">
            {[
              { time: '8:00 AM', meal: 'Desayuno', calories: 320, done: true },
              { time: '1:00 PM', meal: 'Almuerzo', calories: 450, done: true },
              { time: '7:00 PM', meal: 'Cena', calories: 380, done: false },
            ].map((meal, index) => (
              <div
                key={index}
                className={`p-4 rounded-xl border-2 transition-all duration-300 ${
                  meal.done
                    ? 'bg-green-50 dark:bg-green-950/30 border-green-300 dark:border-green-800'
                    : 'bg-gray-50 dark:bg-gray-800 border-gray-200 dark:border-gray-700'
                }`}
              >
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm font-medium text-gray-600 dark:text-gray-400">
                    {meal.time}
                  </span>
                  {meal.done && (
                    <div className="w-6 h-6 bg-green-500 rounded-full flex items-center justify-center">
                      <span className="text-white text-xs">✓</span>
                    </div>
                  )}
                </div>
                <h4 className="font-bold text-gray-900 dark:text-gray-100 mb-1">
                  {meal.meal}
                </h4>
                <p className="text-sm text-gray-600 dark:text-gray-400">
                  {meal.calories} calorías
                </p>
              </div>
            ))}
          </div>
        </Card>

        {/* Achievements */}
        <div className="mt-8">
          <h3 className="text-2xl font-bold text-gray-900 dark:text-gray-100 mb-6">
            Logros Desbloqueados
          </h3>
          <div className="grid md:grid-cols-4 gap-4">
            {[
              { icon: '🔥', title: 'Racha de 7 días', unlocked: true },
              { icon: '💪', title: 'Primera semana', unlocked: true },
              { icon: '⚡', title: '5 kg perdidos', unlocked: true },
              { icon: '🏆', title: 'Meta alcanzada', unlocked: false },
            ].map((achievement, index) => (
              <Card
                key={index}
                className={`p-6 text-center transition-all duration-300 ${
                  achievement.unlocked
                    ? 'bg-gradient-to-br from-yellow-50 to-orange-50 dark:from-yellow-950/30 dark:to-orange-950/30 border-yellow-300 dark:border-yellow-800'
                    : 'opacity-50 grayscale'
                }`}
              >
                <div className="text-4xl mb-2">{achievement.icon}</div>
                <p className="font-bold text-gray-900 dark:text-gray-100">
                  {achievement.title}
                </p>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
