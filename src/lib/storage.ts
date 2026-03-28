import type { Settings, TaskRecord } from '../types';
import { STORAGE_KEYS } from '../types';

export const defaultSettings: Settings = {
  apiKey: '',
  model: 'MiniMax-M2.7-highspeed',
  baseUrl: 'https://api.minimaxi.com/anthropic',
  enableStream: false,
};

export function loadSettings(): Settings {
  try {
    const stored = localStorage.getItem(STORAGE_KEYS.SETTINGS);
    if (stored) {
      return { ...defaultSettings, ...JSON.parse(stored) };
    }
  } catch (e) {
    console.warn('Failed to load settings:', e);
  }
  return defaultSettings;
}

export function saveSettings(settings: Settings): void {
  try {
    localStorage.setItem(STORAGE_KEYS.SETTINGS, JSON.stringify(settings));
  } catch (e) {
    console.warn('Failed to save settings:', e);
  }
}

export function loadRecords(): TaskRecord[] {
  try {
    const stored = localStorage.getItem(STORAGE_KEYS.RECORDS);
    if (stored) {
      return JSON.parse(stored);
    }
  } catch (e) {
    console.warn('Failed to load records:', e);
  }
  return [];
}

export function saveRecords(records: TaskRecord[]): void {
  try {
    localStorage.setItem(STORAGE_KEYS.RECORDS, JSON.stringify(records));
  } catch (e) {
    console.warn('Failed to save records:', e);
  }
}

export function addRecord(record: TaskRecord): void {
  const records = loadRecords();
  records.unshift(record);
  saveRecords(records);
}

export function deleteRecord(id: string): void {
  const records = loadRecords();
  const filtered = records.filter(r => r.id !== id);
  saveRecords(filtered);
}

export function clearAllRecords(): void {
  saveRecords([]);
}

export function updateRecord(id: string, updates: Partial<TaskRecord>): void {
  const records = loadRecords();
  const index = records.findIndex(r => r.id === id);
  if (index !== -1) {
    records[index] = { ...records[index], ...updates };
    saveRecords(records);
  }
}
