import { createContext } from 'react';
import { FeedbackEntry } from '../types';

export interface FeedbackContextType {
  allFeedback: FeedbackEntry[];
  districtFeedback: FeedbackEntry[];
  emailFeedback: FeedbackEntry[];
  loading: boolean;
  error: string | null;
  setFeedbackData: (newData: FeedbackEntry[]) => void;
  getRemark: (id: string, ts: number) => string;
  setRemark: (id: string, ts: number, remark: string) => void;
}

export const FeedbackContext = createContext<FeedbackContextType | undefined>(undefined);
