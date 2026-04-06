import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  TouchableOpacity,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Colors } from '../../constants/colors';
import { useNotes } from '../../contexts/NotesContext';
import Header from '../../components/Header';
import NoteCard from '../../components/NoteCard';
import AddNoteModal from '../../components/AddNoteModal';

export default function IdeasScreen() {
  const { getNotesByCategory } = useNotes();
  const [addVisible, setAddVisible] = useState(false);
  const notes = getNotesByCategory('ideas');

  return (
    <View style={styles.root}>
      <Header />

      <View style={styles.titleRow}>
        <View style={[styles.iconBadge, { backgroundColor: Colors.ideas + '20' }]}>
          <Ionicons name="bulb" size={18} color={Colors.ideas} />
        </View>
        <View>
          <Text style={styles.screenTitle}>Ideas</Text>
          <Text style={styles.screenSub}>{notes.length} creative thoughts</Text>
        </View>
        <TouchableOpacity style={styles.addBtn} onPress={() => setAddVisible(true)}>
          <Ionicons name="add" size={20} color={Colors.ideas} />
        </TouchableOpacity>
      </View>

      {/* Inspirational banner */}
      <View style={styles.inspireBanner}>
        <Text style={styles.inspireText}>
          💡 &nbsp;"Every big idea starts as a small note."
        </Text>
      </View>

      <FlatList
        data={notes}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => <NoteCard note={item} />}
        contentContainerStyle={styles.list}
        showsVerticalScrollIndicator={false}
        ListEmptyComponent={
          <View style={styles.empty}>
            <Ionicons name="bulb-outline" size={48} color={Colors.ideas + '50'} />
            <Text style={styles.emptyText}>No ideas yet</Text>
            <Text style={styles.emptySub}>Capture your next big thought!</Text>
          </View>
        }
      />

      <AddNoteModal
        visible={addVisible}
        onClose={() => setAddVisible(false)}
        defaultCategory="ideas"
      />
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: Colors.background },
  titleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingBottom: 14,
    gap: 12,
  },
  iconBadge: {
    width: 44,
    height: 44,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
  },
  screenTitle: { fontSize: 20, fontWeight: '800', color: Colors.textPrimary },
  screenSub: { fontSize: 12, color: Colors.textSecondary, marginTop: 1 },
  addBtn: {
    marginLeft: 'auto',
    width: 38,
    height: 38,
    borderRadius: 12,
    backgroundColor: Colors.ideas + '20',
    alignItems: 'center',
    justifyContent: 'center',
  },
  inspireBanner: {
    marginHorizontal: 20,
    marginBottom: 14,
    backgroundColor: Colors.ideas + '15',
    borderLeftWidth: 3,
    borderLeftColor: Colors.ideas,
    borderRadius: 10,
    paddingHorizontal: 14,
    paddingVertical: 10,
  },
  inspireText: {
    fontSize: 13,
    color: Colors.ideas,
    fontStyle: 'italic',
    fontWeight: '500',
  },
  list: { paddingHorizontal: 20, paddingBottom: 120 },
  empty: { alignItems: 'center', marginTop: 60, gap: 8 },
  emptyText: { fontSize: 16, fontWeight: '700', color: Colors.textSecondary },
  emptySub: { fontSize: 13, color: Colors.textSecondary, opacity: 0.7 },
});
