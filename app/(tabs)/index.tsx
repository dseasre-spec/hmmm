import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { Colors, CategoryColors, CategoryLabels, CategoryIcons } from '../../constants/colors';
import { useNotes, Category } from '../../contexts/NotesContext';
import Header from '../../components/Header';
import StackedCards from '../../components/StackedCards';

const CATEGORIES: Category[] = ['every', 'fire', 'ideas', 'notes'];

export default function HomeScreen() {
  const { notes, getRecentNotes, getNotesByCategory } = useNotes();
  const recent = getRecentNotes(6);
  const router = useRouter();

  return (
    <View style={styles.root}>
      <Header />
      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
      >
        {/* Greeting */}
        <View style={styles.greeting}>
          <Text style={styles.greetingText}>Good day 👋</Text>
          <Text style={styles.greetingSub}>
            You have{' '}
            <Text style={{ color: Colors.accent, fontWeight: '700' }}>{notes.length}</Text> notes
          </Text>
        </View>

        {/* Stacked Cards */}
        <Text style={styles.sectionLabel}>Recent Notes</Text>
        <StackedCards notes={recent} />

        {/* Category Grid */}
        <Text style={[styles.sectionLabel, { marginTop: 24 }]}>Categories</Text>
        <View style={styles.grid}>
          {CATEGORIES.map((cat) => {
            const color = CategoryColors[cat];
            const count = getNotesByCategory(cat).length;
            return (
              <TouchableOpacity
                key={cat}
                style={[styles.gridCell, { borderColor: color + '40' }]}
                onPress={() => router.push(`/(tabs)/${cat === 'every' ? '' : cat}` as any)}
                activeOpacity={0.8}
              >
                {/* Background accent */}
                <View style={[styles.cellBg, { backgroundColor: color + '12' }]} />

                <View style={[styles.cellIcon, { backgroundColor: color + '22' }]}>
                  <Ionicons name={CategoryIcons[cat] as any} size={20} color={color} />
                </View>
                <Text style={styles.cellLabel}>{CategoryLabels[cat]}</Text>
                <Text style={[styles.cellCount, { color }]}>{count}</Text>
                <Text style={styles.cellCountLabel}>notes</Text>
              </TouchableOpacity>
            );
          })}
        </View>

        {/* Quick Stats Strip */}
        <View style={styles.statsStrip}>
          <View style={styles.stat}>
            <Ionicons name="pin" size={16} color={Colors.accent} />
            <Text style={styles.statValue}>
              {notes.filter((n) => n.isPinned).length}
            </Text>
            <Text style={styles.statLabel}>Pinned</Text>
          </View>
          <View style={styles.statDivider} />
          <View style={styles.stat}>
            <Ionicons name="flame" size={16} color={Colors.fire} />
            <Text style={styles.statValue}>{getNotesByCategory('fire').length}</Text>
            <Text style={styles.statLabel}>Urgent</Text>
          </View>
          <View style={styles.statDivider} />
          <View style={styles.stat}>
            <Ionicons name="today" size={16} color={Colors.accentYellow} />
            <Text style={styles.statValue}>
              {notes.filter((n) => Date.now() - n.createdAt < 86400000).length}
            </Text>
            <Text style={styles.statLabel}>Today</Text>
          </View>
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  scroll: {
    flex: 1,
  },
  content: {
    padding: 20,
    paddingBottom: 120,
  },
  greeting: {
    marginBottom: 20,
  },
  greetingText: {
    fontSize: 24,
    fontWeight: '800',
    color: Colors.textPrimary,
    marginBottom: 4,
  },
  greetingSub: {
    fontSize: 14,
    color: Colors.textSecondary,
  },
  sectionLabel: {
    fontSize: 12,
    fontWeight: '700',
    color: Colors.textSecondary,
    letterSpacing: 1.2,
    textTransform: 'uppercase',
    marginBottom: 14,
  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 12,
  },
  gridCell: {
    width: '47%',
    backgroundColor: Colors.surface,
    borderRadius: 18,
    padding: 16,
    borderWidth: 1,
    overflow: 'hidden',
  },
  cellBg: {
    position: 'absolute',
    right: -10,
    bottom: -10,
    width: 70,
    height: 70,
    borderRadius: 35,
  },
  cellIcon: {
    width: 42,
    height: 42,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 10,
  },
  cellLabel: {
    fontSize: 13,
    fontWeight: '700',
    color: Colors.textPrimary,
    marginBottom: 4,
  },
  cellCount: {
    fontSize: 26,
    fontWeight: '800',
    lineHeight: 30,
  },
  cellCountLabel: {
    fontSize: 11,
    color: Colors.textSecondary,
    marginTop: 1,
  },
  statsStrip: {
    flexDirection: 'row',
    backgroundColor: Colors.surface,
    borderRadius: 16,
    padding: 16,
    marginTop: 20,
    alignItems: 'center',
    justifyContent: 'space-around',
  },
  stat: {
    alignItems: 'center',
    gap: 4,
    flex: 1,
  },
  statValue: {
    fontSize: 20,
    fontWeight: '800',
    color: Colors.textPrimary,
  },
  statLabel: {
    fontSize: 11,
    color: Colors.textSecondary,
  },
  statDivider: {
    width: 1,
    height: 36,
    backgroundColor: Colors.border,
  },
});
