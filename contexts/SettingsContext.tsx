import React, { createContext, useContext, useState, useEffect } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { Category } from './NotesContext';

export type ReminderMode = 'daily' | 'specific';

export interface DaySchedule {
  mon: boolean;
  tue: boolean;
  wed: boolean;
  thu: boolean;
  fri: boolean;
  sat: boolean;
  sun: boolean;
}

export interface CategorySetting {
  enabled: boolean;
  mode: ReminderMode;
  hour: number;
  minute: number;
  days: DaySchedule;
}

export type SettingsMap = Record<Category, CategorySetting>;

const defaultDays: DaySchedule = {
  mon: true,
  tue: true,
  wed: true,
  thu: true,
  fri: true,
  sat: false,
  sun: false,
};

const defaultSettings: SettingsMap = {
  every: { enabled: true, mode: 'daily', hour: 9, minute: 0, days: defaultDays },
  fire: { enabled: true, mode: 'daily', hour: 8, minute: 0, days: defaultDays },
  ideas: { enabled: false, mode: 'specific', hour: 20, minute: 0, days: defaultDays },
  notes: { enabled: false, mode: 'daily', hour: 18, minute: 0, days: defaultDays },
};

interface SettingsContextType {
  settings: SettingsMap;
  updateCategorySetting: (category: Category, patch: Partial<CategorySetting>) => void;
  updateDays: (category: Category, days: Partial<DaySchedule>) => void;
}

const SettingsContext = createContext<SettingsContextType | undefined>(undefined);
const STORAGE_KEY = '@remindy_settings';

export function SettingsProvider({ children }: { children: React.ReactNode }) {
  const [settings, setSettings] = useState<SettingsMap>(defaultSettings);

  useEffect(() => {
    AsyncStorage.getItem(STORAGE_KEY).then((stored) => {
      if (stored) setSettings(JSON.parse(stored));
    });
  }, []);

  const save = (updated: SettingsMap) => {
    AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
  };

  const updateCategorySetting = (category: Category, patch: Partial<CategorySetting>) => {
    setSettings((prev) => {
      const updated = { ...prev, [category]: { ...prev[category], ...patch } };
      save(updated);
      return updated;
    });
  };

  const updateDays = (category: Category, days: Partial<DaySchedule>) => {
    setSettings((prev) => {
      const updated = {
        ...prev,
        [category]: { ...prev[category], days: { ...prev[category].days, ...days } },
      };
      save(updated);
      return updated;
    });
  };

  return (
    <SettingsContext.Provider value={{ settings, updateCategorySetting, updateDays }}>
      {children}
    </SettingsContext.Provider>
  );
}

export function useSettings() {
  const ctx = useContext(SettingsContext);
  if (!ctx) throw new Error('useSettings must be used inside SettingsProvider');
  return ctx;
}
