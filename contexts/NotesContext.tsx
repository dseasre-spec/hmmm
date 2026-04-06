import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';

export type Category = 'every' | 'fire' | 'ideas' | 'notes';

export interface Note {
  id: string;
  title: string;
  content: string;
  category: Category;
  createdAt: number;
  updatedAt: number;
  isPinned?: boolean;
}

interface NotesContextType {
  notes: Note[];
  addNote: (title: string, content: string, category: Category) => void;
  updateNote: (id: string, title: string, content: string) => void;
  deleteNote: (id: string) => void;
  togglePin: (id: string) => void;
  getNotesByCategory: (category: Category) => Note[];
  getRecentNotes: (limit?: number) => Note[];
}

const NotesContext = createContext<NotesContextType | undefined>(undefined);

const STORAGE_KEY = '@remindy_notes';

const SAMPLE_NOTES: Note[] = [
  {
    id: '1',
    title: 'مرحباً بك في تذكيري',
    content: 'ابدأ بإضافة ملاحظاتك السريعة باستخدام زر + أدناه.',
    category: 'every',
    createdAt: Date.now() - 3600000,
    updatedAt: Date.now() - 3600000,
    isPinned: true,
  },
  {
    id: '2',
    title: 'Buy groceries 🛒',
    content: 'Milk, eggs, bread, and coffee. Don\'t forget the avocados!',
    category: 'every',
    createdAt: Date.now() - 7200000,
    updatedAt: Date.now() - 7200000,
  },
  {
    id: '3',
    title: 'Submit project report ⚠️',
    content: 'Deadline is tomorrow at 9 AM. Must include charts and final analysis.',
    category: 'fire',
    createdAt: Date.now() - 1800000,
    updatedAt: Date.now() - 1800000,
    isPinned: true,
  },
  {
    id: '4',
    title: 'App idea: Sleep tracker',
    content: 'Track sleep patterns with mood journaling. Use ML to suggest sleep schedules.',
    category: 'ideas',
    createdAt: Date.now() - 86400000,
    updatedAt: Date.now() - 86400000,
  },
  {
    id: '5',
    title: 'Meeting notes — Monday',
    content: 'Discussed Q2 targets. Need to follow up with design team about the new dashboard.',
    category: 'notes',
    createdAt: Date.now() - 172800000,
    updatedAt: Date.now() - 172800000,
  },
  {
    id: '6',
    title: 'Call dentist 🦷',
    content: 'Book appointment for next week. Ask about teeth whitening options.',
    category: 'fire',
    createdAt: Date.now() - 900000,
    updatedAt: Date.now() - 900000,
  },
  {
    id: '7',
    title: 'Book to read: Atomic Habits',
    content: 'Highly recommended by 3 people this week. Get the audiobook version.',
    category: 'ideas',
    createdAt: Date.now() - 43200000,
    updatedAt: Date.now() - 43200000,
  },
];

export function NotesProvider({ children }: { children: React.ReactNode }) {
  const [notes, setNotes] = useState<Note[]>([]);

  useEffect(() => {
    loadNotes();
  }, []);

  const loadNotes = async () => {
    try {
      const stored = await AsyncStorage.getItem(STORAGE_KEY);
      if (stored) {
        setNotes(JSON.parse(stored));
      } else {
        setNotes(SAMPLE_NOTES);
        await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(SAMPLE_NOTES));
      }
    } catch {
      setNotes(SAMPLE_NOTES);
    }
  };

  const saveNotes = async (updated: Note[]) => {
    try {
      await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
    } catch {}
  };

  const addNote = useCallback((title: string, content: string, category: Category) => {
    const newNote: Note = {
      id: Date.now().toString(),
      title,
      content,
      category,
      createdAt: Date.now(),
      updatedAt: Date.now(),
    };
    setNotes((prev) => {
      const updated = [newNote, ...prev];
      saveNotes(updated);
      return updated;
    });
  }, []);

  const updateNote = useCallback((id: string, title: string, content: string) => {
    setNotes((prev) => {
      const updated = prev.map((n) =>
        n.id === id ? { ...n, title, content, updatedAt: Date.now() } : n
      );
      saveNotes(updated);
      return updated;
    });
  }, []);

  const deleteNote = useCallback((id: string) => {
    setNotes((prev) => {
      const updated = prev.filter((n) => n.id !== id);
      saveNotes(updated);
      return updated;
    });
  }, []);

  const togglePin = useCallback((id: string) => {
    setNotes((prev) => {
      const updated = prev.map((n) =>
        n.id === id ? { ...n, isPinned: !n.isPinned } : n
      );
      saveNotes(updated);
      return updated;
    });
  }, []);

  const getNotesByCategory = useCallback(
    (category: Category) => notes.filter((n) => n.category === category),
    [notes]
  );

  const getRecentNotes = useCallback(
    (limit = 5) =>
      [...notes]
        .sort((a, b) => b.updatedAt - a.updatedAt)
        .slice(0, limit),
    [notes]
  );

  return (
    <NotesContext.Provider
      value={{ notes, addNote, updateNote, deleteNote, togglePin, getNotesByCategory, getRecentNotes }}
    >
      {children}
    </NotesContext.Provider>
  );
}

export function useNotes() {
  const ctx = useContext(NotesContext);
  if (!ctx) throw new Error('useNotes must be used inside NotesProvider');
  return ctx;
}
