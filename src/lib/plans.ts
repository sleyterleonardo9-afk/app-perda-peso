export interface Plan {
  id: string;
  name: string;
  price: number;
  duration: string;
  features: string[];
  recommended?: boolean;
  color: string;
}

export interface DietPlan {
  id: string;
  name: string;
  level: string;
  calories: number;
  meals: Meal[];
  goal: string;
}

export interface Meal {
  time: string;
  name: string;
  foods: string[];
  calories: number;
  protein: number;
  carbs: number;
  fats: number;
}

export const plans: Plan[] = [
  {
    id: 'basico',
    name: 'Plan Básico',
    price: 29,
    duration: 'mes',
    color: 'from-blue-500 to-cyan-500',
    features: [
      'Acceso a dietas básicas',
      'Seguimiento de peso semanal',
      'Rutinas de ejercicio básicas',
      'Soporte por email',
      'Recetas saludables (50+)',
    ],
  },
  {
    id: 'pro',
    name: 'Plan Pro',
    price: 59,
    duration: 'mes',
    recommended: true,
    color: 'from-purple-500 to-pink-500',
    features: [
      'Todo del Plan Básico',
      'Dietas personalizadas por IA',
      'Seguimiento diario de progreso',
      'Rutinas avanzadas de tonificación',
      'Soporte prioritario 24/7',
      'Recetas premium (200+)',
      'Coach virtual personalizado',
      'Análisis de composición corporal',
    ],
  },
  {
    id: 'premium',
    name: 'Plan Premium',
    price: 99,
    duration: 'mes',
    color: 'from-orange-500 to-red-500',
    features: [
      'Todo del Plan Pro',
      'Nutricionista personal asignado',
      'Videollamadas semanales con coach',
      'Plan de suplementación personalizado',
      'Acceso a comunidad VIP',
      'Recetas gourmet ilimitadas',
      'Ajustes de dieta en tiempo real',
      'Garantía de resultados o reembolso',
      'App móvil premium sin anuncios',
    ],
  },
];

export const dietPlans: DietPlan[] = [
  {
    id: 'perdida-rapida',
    name: 'Pérdida Rápida',
    level: 'Intensivo',
    calories: 1500,
    goal: 'Perder 2-3 kg por semana',
    meals: [
      {
        time: '7:00 AM',
        name: 'Desayuno Energético',
        foods: ['2 huevos revueltos', 'Espinacas salteadas', 'Té verde', '1 rebanada pan integral'],
        calories: 320,
        protein: 24,
        carbs: 28,
        fats: 12,
      },
      {
        time: '10:00 AM',
        name: 'Snack Matutino',
        foods: ['Yogurt griego natural', 'Puñado de almendras', 'Arándanos'],
        calories: 180,
        protein: 15,
        carbs: 12,
        fats: 8,
      },
      {
        time: '1:00 PM',
        name: 'Almuerzo Balanceado',
        foods: ['Pechuga de pollo a la plancha (150g)', 'Ensalada mixta grande', 'Quinoa (1/2 taza)', 'Aceite de oliva'],
        calories: 450,
        protein: 42,
        carbs: 35,
        fats: 14,
      },
      {
        time: '4:00 PM',
        name: 'Merienda',
        foods: ['Batido de proteína', 'Manzana verde', 'Mantequilla de maní (1 cdta)'],
        calories: 220,
        protein: 20,
        carbs: 22,
        fats: 6,
      },
      {
        time: '7:00 PM',
        name: 'Cena Ligera',
        foods: ['Salmón al horno (120g)', 'Brócoli al vapor', 'Batata asada pequeña'],
        calories: 380,
        protein: 35,
        carbs: 28,
        fats: 15,
      },
    ],
  },
  {
    id: 'tonificacion',
    name: 'Tonificación Muscular',
    level: 'Moderado',
    calories: 2000,
    goal: 'Ganar músculo y perder grasa',
    meals: [
      {
        time: '7:00 AM',
        name: 'Desayuno Proteico',
        foods: ['Avena con proteína', '3 claras + 1 huevo entero', 'Plátano', 'Nueces'],
        calories: 480,
        protein: 35,
        carbs: 52,
        fats: 14,
      },
      {
        time: '10:00 AM',
        name: 'Pre-Entrenamiento',
        foods: ['Batido de frutas', 'Granola casera', 'Semillas de chía'],
        calories: 280,
        protein: 12,
        carbs: 45,
        fats: 8,
      },
      {
        time: '1:00 PM',
        name: 'Almuerzo Post-Gym',
        foods: ['Carne magra (180g)', 'Arroz integral (1 taza)', 'Vegetales mixtos', 'Aguacate'],
        calories: 620,
        protein: 48,
        carbs: 58,
        fats: 18,
      },
      {
        time: '4:00 PM',
        name: 'Snack Proteico',
        foods: ['Requesón', 'Fresas', 'Almendras tostadas'],
        calories: 240,
        protein: 22,
        carbs: 18,
        fats: 10,
      },
      {
        time: '7:30 PM',
        name: 'Cena Reparadora',
        foods: ['Pavo a la plancha (150g)', 'Ensalada César light', 'Camote asado', 'Espárragos'],
        calories: 480,
        protein: 42,
        carbs: 42,
        fats: 14,
      },
    ],
  },
  {
    id: 'mantenimiento',
    name: 'Mantenimiento Saludable',
    level: 'Suave',
    calories: 1800,
    goal: 'Mantener peso y mejorar salud',
    meals: [
      {
        time: '8:00 AM',
        name: 'Desayuno Completo',
        foods: ['Tostadas integrales con aguacate', 'Huevo pochado', 'Tomate', 'Café con leche'],
        calories: 380,
        protein: 18,
        carbs: 42,
        fats: 16,
      },
      {
        time: '11:00 AM',
        name: 'Snack Saludable',
        foods: ['Frutas mixtas', 'Yogurt natural', 'Miel'],
        calories: 200,
        protein: 8,
        carbs: 35,
        fats: 4,
      },
      {
        time: '2:00 PM',
        name: 'Almuerzo Equilibrado',
        foods: ['Pescado blanco (140g)', 'Ensalada mediterránea', 'Pan pita integral', 'Hummus'],
        calories: 520,
        protein: 38,
        carbs: 48,
        fats: 18,
      },
      {
        time: '5:00 PM',
        name: 'Merienda',
        foods: ['Batido verde', 'Galletas de avena caseras', 'Té de hierbas'],
        calories: 220,
        protein: 8,
        carbs: 32,
        fats: 8,
      },
      {
        time: '8:00 PM',
        name: 'Cena Ligera',
        foods: ['Pollo al curry light', 'Arroz basmati', 'Vegetales salteados'],
        calories: 480,
        protein: 36,
        carbs: 52,
        fats: 12,
      },
    ],
  },
];

export const testimonials = [
  {
    name: 'María González',
    age: 32,
    weightLost: 15,
    time: '3 meses',
    image: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400&h=400&fit=crop',
    quote: 'Perdí 15 kg en 3 meses. ¡Me siento increíble y llena de energía!',
    plan: 'Pro',
  },
  {
    name: 'Carlos Ramírez',
    age: 28,
    weightLost: 22,
    time: '5 meses',
    image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400&h=400&fit=crop',
    quote: 'El plan de tonificación cambió mi vida. Ahora tengo el cuerpo que siempre quise.',
    plan: 'Premium',
  },
  {
    name: 'Ana Martínez',
    age: 45,
    weightLost: 18,
    time: '4 meses',
    image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400&h=400&fit=crop',
    quote: 'A mis 45 años logré lo que nunca pensé posible. ¡Gracias al equipo!',
    plan: 'Pro',
  },
];
