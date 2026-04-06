import React, { useState, useRef } from 'react';
import {
  View,
  Text,
  StyleSheet,
  PanResponder,
  Animated,
  Dimensions,
  TouchableOpacity,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Colors, CategoryColors, CategoryLabels, CategoryIcons } from '../constants/colors';
import { Note } from '../contexts/NotesContext';

const { width } = Dimensions.get('window');
const CARD_WIDTH = width - 48;
const SWIPE_THRESHOLD = 80;

interface Props {
  notes: Note[];
}

function timeAgo(ts: number): string {
  const diff = Date.now() - ts;
  const min = Math.floor(diff / 60000);
  if (min < 1) return 'Just now';
  if (min < 60) return `${min}m ago`;
  const hr = Math.floor(min / 60);
  if (hr < 24) return `${hr}h ago`;
  return `${Math.floor(hr / 24)}d ago`;
}

export default function StackedCards({ notes }: Props) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const position = useRef(new Animated.ValueXY()).current;
  const rotate = position.x.interpolate({
    inputRange: [-width / 2, 0, width / 2],
    outputRange: ['-8deg', '0deg', '8deg'],
  });

  const panResponder = PanResponder.create({
    onStartShouldSetPanResponder: () => true,
    onPanResponderMove: (_, gesture) => {
      position.setValue({ x: gesture.dx, y: gesture.dy * 0.3 });
    },
    onPanResponderRelease: (_, gesture) => {
      if (Math.abs(gesture.dx) > SWIPE_THRESHOLD) {
        const dir = gesture.dx > 0 ? 1 : -1;
        Animated.timing(position, {
          toValue: { x: dir * (width + 50), y: gesture.dy * 0.3 },
          duration: 250,
          useNativeDriver: true,
        }).start(() => {
          position.setValue({ x: 0, y: 0 });
          setCurrentIndex((prev) => (prev + 1) % notes.length);
        });
      } else {
        Animated.spring(position, {
          toValue: { x: 0, y: 0 },
          useNativeDriver: true,
          tension: 80,
          friction: 10,
        }).start();
      }
    },
  });

  if (!notes.length) {
    return (
      <View style={styles.emptyStack}>
        <Ionicons name="documents-outline" size={40} color={Colors.textSecondary} />
        <Text style={styles.emptyText}>No notes yet. Tap + to add one!</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      {/* Back cards (static, slightly offset) */}
      {[2, 1].map((offset) => {
        const cardIndex = (currentIndex + offset) % notes.length;
        const note = notes[cardIndex];
        const color = CategoryColors[note.category];
        return (
          <View
            key={`back-${offset}`}
            style={[
              styles.card,
              {
                backgroundColor: Colors.surface,
                top: offset * 10,
                transform: [{ scale: 1 - offset * 0.04 }],
                borderTopColor: color,
              },
            ]}
          >
            <View style={[styles.cardAccentBar, { backgroundColor: color }]} />
          </View>
        );
      })}

      {/* Front card (interactive) */}
      {(() => {
        const note = notes[currentIndex];
        const color = CategoryColors[note.category];
        return (
          <Animated.View
            {...panResponder.panHandlers}
            style={[
              styles.card,
              styles.frontCard,
              {
                backgroundColor: Colors.surface,
                borderTopColor: color,
                transform: [
                  { translateX: position.x },
                  { translateY: position.y },
                  { rotate },
                ],
              },
            ]}
          >
            <View style={[styles.cardAccentBar, { backgroundColor: color }]} />

            {/* Category badge */}
            <View style={[styles.categoryBadge, { backgroundColor: color + '25', borderColor: color + '60' }]}>
              <Ionicons name={CategoryIcons[note.category] as any} size={12} color={color} />
              <Text style={[styles.categoryText, { color }]}>
                {CategoryLabels[note.category]}
              </Text>
            </View>

            {/* Note content */}
            <Text style={styles.cardTitle} numberOfLines={2}>
              {note.title}
            </Text>
            <Text style={styles.cardContent} numberOfLines={4}>
              {note.content}
            </Text>

            {/* Footer */}
            <View style={styles.cardFooter}>
              <Text style={styles.cardTime}>{timeAgo(note.updatedAt)}</Text>
              {note.isPinned && (
                <View style={styles.pinnedBadge}>
                  <Ionicons name="pin" size={11} color={Colors.accent} />
                  <Text style={styles.pinnedText}>Pinned</Text>
                </View>
              )}
              <View style={styles.swipeHint}>
                <Ionicons name="arrow-back" size={13} color={Colors.textSecondary} />
                <Text style={styles.swipeText}>swipe</Text>
                <Ionicons name="arrow-forward" size={13} color={Colors.textSecondary} />
              </View>
            </View>
          </Animated.View>
        );
      })()}

      {/* Counter */}
      <View style={styles.dotsRow}>
        {notes.slice(0, Math.min(notes.length, 7)).map((_, i) => (
          <TouchableOpacity
            key={i}
            style={[
              styles.dot,
              i === currentIndex % Math.min(notes.length, 7) && styles.dotActive,
            ]}
            onPress={() => setCurrentIndex(i)}
          />
        ))}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    height: 240,
    marginVertical: 8,
  },
  emptyStack: {
    height: 200,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 12,
  },
  emptyText: {
    color: Colors.textSecondary,
    fontSize: 14,
  },
  card: {
    width: CARD_WIDTH,
    height: 190,
    borderRadius: 20,
    position: 'absolute',
    borderTopWidth: 3,
    padding: 18,
    overflow: 'hidden',
  },
  frontCard: {
    top: 0,
    zIndex: 10,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.3,
    shadowRadius: 16,
    elevation: 12,
  },
  cardAccentBar: {
    position: 'absolute',
    right: 0,
    top: 0,
    bottom: 0,
    width: 4,
    opacity: 0.5,
  },
  categoryBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    alignSelf: 'flex-start',
    paddingHorizontal: 9,
    paddingVertical: 4,
    borderRadius: 20,
    borderWidth: 1,
    marginBottom: 10,
  },
  categoryText: {
    fontSize: 11,
    fontWeight: '700',
    letterSpacing: 0.5,
  },
  cardTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: Colors.textPrimary,
    marginBottom: 6,
    lineHeight: 22,
  },
  cardContent: {
    fontSize: 13,
    color: Colors.textSecondary,
    lineHeight: 19,
    flex: 1,
  },
  cardFooter: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 10,
    gap: 8,
  },
  cardTime: {
    fontSize: 11,
    color: Colors.textSecondary,
    flex: 1,
  },
  pinnedBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 3,
  },
  pinnedText: {
    fontSize: 11,
    color: Colors.accent,
    fontWeight: '600',
  },
  swipeHint: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    opacity: 0.5,
  },
  swipeText: {
    fontSize: 10,
    color: Colors.textSecondary,
  },
  dotsRow: {
    flexDirection: 'row',
    gap: 6,
    marginTop: 204,
  },
  dot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: Colors.surfaceLight,
  },
  dotActive: {
    width: 18,
    backgroundColor: Colors.accent,
  },
});
