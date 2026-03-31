export interface FeedbackEntry {
  id: string;
  spId?: number;
  fb: string;
  stars: number;
  comment: string;
  date: string;
  time: string;
  ts: number;
  s: Sentiment;
  district: string;
}

export type Sentiment = 'positive' | 'neutral' | 'negative';

export type SortOption = 'd' | 'hi' | 'lo';

export type FilterOption = 'all' | 'positive' | 'neutral' | 'negative' | 'all-neg';

export interface DistrictSummary {
  name: string;
  total: number;
  pos: number;
  neu: number;
  neg: number;
}

export interface Metrics {
  total: number;
  avgRating: string;
  satisfactionRate: number;
  positiveCount: number;
  neutralCount: number;
  negativeCount: number;
}
