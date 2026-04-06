export const Colors = {
  // Base
  background: '#222222',
  surface: '#2C2C2C',
  surfaceLight: '#353535',

  // Light variant
  cardLight: '#E9F5FD',

  // Accents
  accent: '#7ACBFF',
  accentGreen: '#718E6C',
  accentYellow: '#F8E099',
  accentRed: '#FF5F6C',

  // Text
  textPrimary: '#FFFFFF',
  textSecondary: '#AAAAAA',
  textDark: '#222222',

  // Categories
  every: '#7ACBFF',
  fire: '#FF5F6C',
  ideas: '#718E6C',
  notes: '#F8E099',

  // UI
  border: '#3A3A3A',
  overlay: 'rgba(0,0,0,0.6)',
  tabBar: '#1A1A1A',
};

export const CategoryColors: Record<string, string> = {
  every: Colors.every,
  fire: Colors.fire,
  ideas: Colors.ideas,
  notes: Colors.notes,
};

export const CategoryLabels: Record<string, string> = {
  every: 'Every',
  fire: 'Fire Zone',
  ideas: 'Ideas',
  notes: 'Notes',
};

export const CategoryIcons: Record<string, string> = {
  every: 'flash',
  fire: 'flame',
  ideas: 'bulb',
  notes: 'document-text',
};
