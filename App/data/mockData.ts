
import { EnergyData, UserProgress, Badge, SubscriptionPlan, EnergyReport } from '../types';

export const mockEnergyData: EnergyData[] = [
  {
    id: '1',
    date: '2024-01-15',
    consumption: 25.5,
    cost: 3.20,
    co2Saved: 12.8,
    source: 'solar'
  },
  {
    id: '2',
    date: '2024-01-14',
    consumption: 28.2,
    cost: 3.55,
    co2Saved: 14.1,
    source: 'solar'
  },
  {
    id: '3',
    date: '2024-01-13',
    consumption: 32.1,
    cost: 4.05,
    co2Saved: 16.0,
    source: 'wind'
  },
  {
    id: '4',
    date: '2024-01-12',
    consumption: 29.8,
    cost: 3.75,
    co2Saved: 14.9,
    source: 'solar'
  },
  {
    id: '5',
    date: '2024-01-11',
    consumption: 26.3,
    cost: 3.30,
    co2Saved: 13.2,
    source: 'battery'
  },
];

export const mockBadges: Badge[] = [
  {
    id: '1',
    name: 'Green Starter',
    description: 'Save your first 10kg of CO₂',
    icon: '🌱',
    unlockedAt: '2024-01-10',
  },
  {
    id: '2',
    name: 'Energy Saver',
    description: 'Maintain a 7-day streak',
    icon: '⚡',
    unlockedAt: '2024-01-12',
  },
  {
    id: '3',
    name: 'Solar Champion',
    description: 'Use 100% solar energy for a week',
    icon: '☀️',
    progress: 5,
    target: 7,
  },
  {
    id: '4',
    name: 'Cost Cutter',
    description: 'Save $100 in energy costs',
    icon: '💰',
    progress: 45,
    target: 100,
  },
];

export const mockUserProgress: UserProgress = {
  currentStreak: 12,
  longestStreak: 18,
  totalCo2Saved: 245.6,
  totalCostSaved: 89.50,
  badges: mockBadges,
  level: 3,
  xp: 1250,
};

export const subscriptionPlans: SubscriptionPlan[] = [
  {
    id: 'plus',
    name: 'Plus',
    price: 15,
    maxEnergySources: 3,
    reportFrequency: 'weekly',
    hasAnomalyAlerts: false,
    hasESGReports: false,
    hasAPIIntegration: false,
    features: [
      'Track up to 3 energy sources',
      'Weekly sustainability reports',
      'Basic progress tracking',
      'CO₂ savings calculator',
      'Mobile app access'
    ]
  },
  {
    id: 'premiere',
    name: 'Premiere',
    price: 30,
    isPopular: true,
    maxEnergySources: -1, // unlimited
    reportFrequency: 'daily',
    hasAnomalyAlerts: true,
    hasESGReports: false,
    hasAPIIntegration: false,
    features: [
      'Unlimited energy tracking',
      'Daily detailed reports',
      'Anomaly detection alerts',
      'Advanced analytics',
      'Priority support',
      'Export to PDF/Excel'
    ]
  },
  {
    id: 'enterprise',
    name: 'Enterprise',
    price: 100,
    maxEnergySources: -1,
    reportFrequency: 'daily',
    hasAnomalyAlerts: true,
    hasESGReports: true,
    hasAPIIntegration: true,
    features: [
      'Everything in Premiere',
      'ESG/BRSR compliance reports',
      'Scope 1-3 emissions tracking',
      'API integrations',
      'Custom dashboards',
      'Dedicated account manager'
    ]
  }
];

export const mockReports: EnergyReport[] = [
  {
    id: '1',
    title: 'Weekly Energy Report',
    period: 'Jan 8-14, 2024',
    totalConsumption: 185.2,
    totalCost: 23.15,
    totalCo2Saved: 92.6,
    efficiency: 87,
    recommendations: [
      'Consider adding battery storage for peak hours',
      'Your solar efficiency is 12% above average',
      'Reduce consumption during 2-4 PM for better savings'
    ],
    chartData: {
      labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
      datasets: [{
        data: [25.5, 28.2, 32.1, 29.8, 26.3, 22.1, 21.2]
      }]
    }
  }
];
