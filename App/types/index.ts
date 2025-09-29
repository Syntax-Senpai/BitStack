
export interface EnergyData {
  id: string;
  date: string;
  consumption: number; // kWh
  cost: number; // USD
  co2Saved: number; // kg
  source: 'solar' | 'wind' | 'grid' | 'battery';
}

export interface UserProgress {
  currentStreak: number;
  longestStreak: number;
  totalCo2Saved: number;
  totalCostSaved: number;
  badges: Badge[];
  level: number;
  xp: number;
}

export interface Badge {
  id: string;
  name: string;
  description: string;
  icon: string;
  unlockedAt?: string;
  progress?: number;
  target?: number;
}

export interface SubscriptionPlan {
  id: string;
  name: string;
  price: number;
  features: string[];
  isPopular?: boolean;
  maxEnergySources: number;
  reportFrequency: 'weekly' | 'daily';
  hasAnomalyAlerts: boolean;
  hasESGReports: boolean;
  hasAPIIntegration: boolean;
}

export interface ChatMessage {
  id: string;
  text: string;
  isUser: boolean;
  timestamp: string;
}

export interface EnergyReport {
  id: string;
  title: string;
  period: string;
  totalConsumption: number;
  totalCost: number;
  totalCo2Saved: number;
  efficiency: number;
  recommendations: string[];
  chartData: any;
}
