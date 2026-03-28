export interface Settings {
  apiKey: string;
  model: string;
  baseUrl: string;
  enableStream: boolean;
}

export interface AIResult {
  friction_source: string;
  starter_action: string;
  fifteen_min_plan: string[];
  minimum_goal: string;
  gentle_message: string;
  reflection_question: string;
}

export interface TaskRecord {
  id: string;
  task: string;
  availableTime: string;
  energy: string;
  emotion: string;
  goalLevel: string;
  allowBreak: boolean;
  result: AIResult;
  createdAt: number;
  completed?: boolean;
}

export interface TaskInput {
  task: string;
  availableTime: string;
  energy: string;
  emotion: string;
  goalLevel: string;
  allowBreak: boolean;
}

export const STORAGE_KEYS = {
  SETTINGS: 'xiandian-settings',
  RECORDS: 'xiandian-records',
} as const;
