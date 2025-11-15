'use client';

import { useState } from 'react';
import { ArrowRight, Award, CheckCircle, Flame, Heart, Scale, Sparkles, Star, TrendingDown, Users, Zap } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { PricingCard } from '@/components/custom/pricing-card';
import { DietCard } from '@/components/custom/diet-card';
import { plans, dietPlans, testimonials } from '@/lib/plans';

export default function Home() {
  const [selectedPlan, setSelectedPlan] = useState<string | null>(null);

  const handleSelectPlan = (planId: string) => {
    setSelectedPlan(planId);
    // Aquí integrarías con Stripe/PayPal
    alert(`¡Excelente elección! Plan seleccionado: ${planId}\n\nEn producción, aquí se abriría el checkout de pago.`);
  };

  const handleSelectDiet = (dietId: string) => {
    // Redirigir a página de dieta detallada
    alert(`Ver detalles completos de la dieta: ${dietId}\n\nEn producción, esto abriría la vista detallada con todas las comidas y recetas.`);
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-white via-purple-50/30 to-white dark:from-gray-950 dark:via-purple-950/10 dark:to-gray-950">
      {/* Hero Section */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-purple-600/10 via-pink-500/10 to-orange-500/10 dark:from-purple-600/5 dark:via-pink-500/5 dark:to-orange-500/5" />
        
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-20 pb-24 sm:pt-28 sm:pb-32">
          <div className="text-center space-y-8">
            {/* Badge */}
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-purple-100 to-pink-100 dark:from-purple-950/50 dark:to-pink-950/50 rounded-full border border-purple-200 dark:border-purple-800">
              <Sparkles className="w-4 h-4 text-purple-600 dark:text-purple-400" />
              <span className="text-sm font-semibold text-purple-900 dark:text-purple-300">
                +10,000 personas transformadas
              </span>
            </div>

            {/* Main Heading */}
            <div className="space-y-4">
              <h1 className="text-5xl sm:text-6xl lg:text-7xl font-extrabold tracking-tight">
                <span className="block text-gray-900 dark:text-gray-100">
                  Transforma Tu Cuerpo
                </span>
                <span className="block bg-gradient-to-r from-purple-600 via-pink-600 to-orange-600 bg-clip-text text-transparent">
                  En Tiempo Récord
                </span>
              </h1>
              <p className="max-w-3xl mx-auto text-xl sm:text-2xl text-gray-600 dark:text-gray-400">
                Pierde peso de forma saludable con planes personalizados, dietas balanceadas y seguimiento profesional. 
                <span className="font-bold text-purple-600 dark:text-purple-400"> Resultados garantizados.</span>
              </p>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-6 max-w-4xl mx-auto pt-8">
              {[
                { icon: TrendingDown, value: '2-3 kg', label: 'Por semana' },
                { icon: Users, value: '10,000+', label: 'Usuarios activos' },
                { icon: Award, value: '98%', label: 'Satisfacción' },
                { icon: Zap, value: '24/7', label: 'Soporte' },
              ].map((stat, index) => (
                <div key={index} className="p-4 bg-white/80 dark:bg-gray-900/50 backdrop-blur-sm rounded-2xl border border-gray-200 dark:border-gray-800 shadow-lg">
                  <stat.icon className="w-8 h-8 mx-auto mb-2 text-purple-600 dark:text-purple-400" />
                  <p className="text-2xl font-bold text-gray-900 dark:text-gray-100">{stat.value}</p>
                  <p className="text-sm text-gray-600 dark:text-gray-400">{stat.label}</p>
                </div>
              ))}
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center pt-4">
              <Button
                size="lg"
                className="h-14 px-8 text-lg font-semibold bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 shadow-xl hover:shadow-2xl transition-all duration-300"
                onClick={() => document.getElementById('planes')?.scrollIntoView({ behavior: 'smooth' })}
              >
                Comenzar Ahora
                <ArrowRight className="ml-2 w-5 h-5" />
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="h-14 px-8 text-lg font-semibold border-2 hover:bg-purple-50 dark:hover:bg-purple-950/30"
                onClick={() => document.getElementById('dietas')?.scrollIntoView({ behavior: 'smooth' })}
              >
                Ver Dietas
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="py-20 bg-white dark:bg-gray-950">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl sm:text-5xl font-bold text-gray-900 dark:text-gray-100 mb-4">
              ¿Por Qué Elegirnos?
            </h2>
            <p className="text-xl text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
              Método científicamente probado para resultados rápidos y duraderos
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                icon: Scale,
                title: 'Resultados Rápidos',
                description: 'Pierde 2-3 kg por semana de forma saludable con nuestro método científico probado.',
                color: 'from-blue-500 to-cyan-500',
              },
              {
                icon: Heart,
                title: '100% Confiable',
                description: 'Planes diseñados por nutricionistas certificados. Tu salud es nuestra prioridad.',
                color: 'from-pink-500 to-rose-500',
              },
              {
                icon: Flame,
                title: 'Personalización Total',
                description: 'Dietas y rutinas adaptadas a tu metabolismo, objetivos y estilo de vida.',
                color: 'from-orange-500 to-red-500',
              },
            ].map((benefit, index) => (
              <div
                key={index}
                className="group p-8 bg-gradient-to-br from-gray-50 to-white dark:from-gray-900 dark:to-gray-800 rounded-2xl border border-gray-200 dark:border-gray-700 hover:shadow-2xl transition-all duration-300 hover:scale-105"
              >
                <div className={`w-16 h-16 mb-6 rounded-2xl bg-gradient-to-br ${benefit.color} flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform duration-300`}>
                  <benefit.icon className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-2xl font-bold text-gray-900 dark:text-gray-100 mb-3">
                  {benefit.title}
                </h3>
                <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
                  {benefit.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Diet Plans Section */}
      <section id="dietas" className="py-20 bg-gradient-to-b from-purple-50/50 to-white dark:from-purple-950/10 dark:to-gray-950">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl sm:text-5xl font-bold text-gray-900 dark:text-gray-100 mb-4">
              Dietas Balanceadas
            </h2>
            <p className="text-xl text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
              Planes nutricionales diseñados por expertos para cada objetivo
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {dietPlans.map((diet) => (
              <DietCard key={diet.id} diet={diet} onSelect={handleSelectDiet} />
            ))}
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section id="planes" className="py-20 bg-white dark:bg-gray-950">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl sm:text-5xl font-bold text-gray-900 dark:text-gray-100 mb-4">
              Elige Tu Plan
            </h2>
            <p className="text-xl text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
              Inversión en tu salud con garantía de resultados
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {plans.map((plan) => (
              <PricingCard key={plan.id} plan={plan} onSelect={handleSelectPlan} />
            ))}
          </div>

          {/* Payment Methods */}
          <div className="mt-16 text-center">
            <p className="text-sm text-gray-600 dark:text-gray-400 mb-4">
              Métodos de pago seguros:
            </p>
            <div className="flex items-center justify-center gap-6 flex-wrap">
              <div className="px-6 py-3 bg-gray-100 dark:bg-gray-800 rounded-lg font-semibold text-gray-700 dark:text-gray-300">
                💳 Tarjetas
              </div>
              <div className="px-6 py-3 bg-gray-100 dark:bg-gray-800 rounded-lg font-semibold text-gray-700 dark:text-gray-300">
                🔒 PayPal
              </div>
              <div className="px-6 py-3 bg-gray-100 dark:bg-gray-800 rounded-lg font-semibold text-gray-700 dark:text-gray-300">
                🏦 Transferencia
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-20 bg-gradient-to-b from-purple-50/50 to-white dark:from-purple-950/10 dark:to-gray-950">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl sm:text-5xl font-bold text-gray-900 dark:text-gray-100 mb-4">
              Historias de Éxito
            </h2>
            <p className="text-xl text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
              Miles de personas ya transformaron sus vidas
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <div
                key={index}
                className="p-6 bg-white dark:bg-gray-900 rounded-2xl border border-gray-200 dark:border-gray-800 shadow-lg hover:shadow-2xl transition-all duration-300"
              >
                <div className="flex items-center gap-4 mb-4">
                  <img
                    src={testimonial.image}
                    alt={testimonial.name}
                    className="w-16 h-16 rounded-full object-cover border-4 border-purple-200 dark:border-purple-800"
                  />
                  <div>
                    <h4 className="font-bold text-gray-900 dark:text-gray-100">
                      {testimonial.name}
                    </h4>
                    <p className="text-sm text-gray-600 dark:text-gray-400">
                      {testimonial.age} años • Plan {testimonial.plan}
                    </p>
                  </div>
                </div>

                <div className="flex gap-1 mb-3">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 fill-yellow-400 text-yellow-400" />
                  ))}
                </div>

                <p className="text-gray-700 dark:text-gray-300 mb-4 italic">
                  "{testimonial.quote}"
                </p>

                <div className="flex items-center gap-2 text-sm">
                  <div className="px-3 py-1 bg-gradient-to-r from-green-100 to-emerald-100 dark:from-green-950/50 dark:to-emerald-950/50 rounded-full">
                    <span className="font-bold text-green-700 dark:text-green-400">
                      -{testimonial.weightLost} kg
                    </span>
                  </div>
                  <span className="text-gray-600 dark:text-gray-400">
                    en {testimonial.time}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-20 bg-gradient-to-r from-purple-600 via-pink-600 to-orange-600">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl sm:text-5xl font-bold text-white mb-6">
            ¿Listo Para Transformarte?
          </h2>
          <p className="text-xl text-purple-100 mb-8">
            Únete a miles de personas que ya lograron sus objetivos
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button
              size="lg"
              className="h-14 px-8 text-lg font-semibold bg-white text-purple-600 hover:bg-gray-100 shadow-xl hover:shadow-2xl transition-all duration-300"
              onClick={() => document.getElementById('planes')?.scrollIntoView({ behavior: 'smooth' })}
            >
              Comenzar Mi Transformación
              <Sparkles className="ml-2 w-5 h-5" />
            </Button>
          </div>
          <p className="mt-6 text-sm text-purple-100">
            ✓ Sin compromisos a largo plazo • ✓ Garantía de 30 días • ✓ Cancela cuando quieras
          </p>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 bg-gray-950 text-gray-400">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="mb-4">
            © 2024 FitTransform. Todos los derechos reservados.
          </p>
          <p className="text-sm">
            Consulta con tu médico antes de comenzar cualquier programa de pérdida de peso.
          </p>
        </div>
      </footer>
    </div>
  );
}
