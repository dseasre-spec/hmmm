import React from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  Alert,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Colors, CategoryColors, CategoryIcons } from '../constants/colors';
import { Note, useNotes } from '../contexts/NotesContext';

interface Props {
  note: Note;
  showCategory?: boolean;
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

export default function NoteCard({ note, showCategory = false }: Props) {
  const { deleteNote, togglePin } = useNotes();
  const color = CategoryColors[note.category];

  const confirmDelete = () => {
    Alert.alert('Delete Note', 'Are you sure you want to delete this note?', [
      { text: 'Cancel', style: 'cancel' },
      { text: 'Delete', style: 'destructive', onPress: () => deleteNote(note.id) },
    ]);
  };

  return (
    <View style={[styles.card, { borderLeftColor: color }]}>
      {/* Top row */}
      <View style={styles.topRow}>
        <Text style={styles.title} numberOfLines={1}>
          {note.title}
        </Text>
        <View style={styles.actions}>
          <TouchableOpacity
            style={styles.actionBtn}
            onPress={() => togglePin(note.id)}
            hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}
          >
            <Ionicons
              name={note.isPinned ? 'pin' : 'pin-outline'}
              size={16}
              color={note.isPinned ? Colors.accent : Colors.textSecondary}
            />
          </TouchableOpacity>
          <TouchableOpacity
            style={styles.actionBtn}
            onPress={confirmDelete}
            hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}
          >
            <Ionicons name="trash-outline" size={16} color={Colors.textSecondary} />
          </TouchableOpacity>
        </View>
      </View>

      {/* Content */}
      {!!note.content && (
        <Text style={styles.content} numberOfLines={3}>
          {note.content}
        </Text>
      )}

      {/* Footer */}
      <View style={styles.footer}>
        <Text style={styles.time}>{timeAgo(note.updatedAt)}</Text>
        {showCategory && (
          <View style={[styles.catTag, { backgroundColor: color + '20', borderColor: color + '50' }]}>
            <Ionicons name={CategoryIcons[note.category] as any} size={10} color={color} />
            <Text style={[styles.catText, { color }]}>{note.category}</Text>
          </View>
        )}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: Colors.surface,
    borderRadius: 16,
    padding: 16,
    marginBottom: 12,
    borderLeftWidth: 3,
  },
  topRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 6,
    gap: 8,
  },
  title: {
    flex: 1,
    fontSize: 15,
    fontWeight: '700',
    color: Colors.textPrimary,
  },
  actions: {
    flexDirection: 'row',
    gap: 4,
  },
  actionBtn: {
    width: 32,
    height: 32,
    borderRadius: 8,
    backgroundColor: Colors.surfaceLight,
    alignItems: 'center',
    justifyContent: 'center',
  },
  content: {
    fontSize: 13,
    color: Colors.textSecondary,
    lineHeight: 20,
    marginBottom: 10,
  },
  footer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  time: {
    fontSize: 11,
    color: Colors.textSecondary,
  },
  catTag: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 3,
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 12,
    borderWidth: 1,
  },
  catText: {
    fontSize: 10,
    fontWeight: '600',
    textTransform: 'capitalize',
  },
});
