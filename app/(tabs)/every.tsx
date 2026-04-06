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

export default function EveryScreen() {
  const { getNotesByCategory } = useNotes();
  const [addVisible, setAddVisible] = useState(false);
  const notes = getNotesByCategory('every');
  const pinned = notes.filter((n) => n.isPinned);
  const rest = notes.filter((n) => !n.isPinned);

  return (
    <View style={styles.root}>
      <Header />
      <View style={styles.titleRow}>
        <View style={[styles.iconBadge, { backgroundColor: Colors.every + '20' }]}>
          <Ionicons name="flash" size={18} color={Colors.every} />
        </View>
        <View>
          <Text style={styles.screenTitle}>Every</Text>
          <Text style={styles.screenSub}>{notes.length} quick notes</Text>
        </View>
        <TouchableOpacity style={styles.addBtn} onPress={() => setAddVisible(true)}>
          <Ionicons name="add" size={20} color={Colors.every} />
        </TouchableOpacity>
      </View>

      <FlatList
        data={[...pinned, ...rest]}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => <NoteCard note={item} />}
        contentContainerStyle={styles.list}
        showsVerticalScrollIndicator={false}
        ListEmptyComponent={
          <View style={styles.empty}>
            <Ionicons name="flash-outline" size={48} color={Colors.every + '50'} />
            <Text style={styles.emptyText}>No quick notes yet</Text>
            <Text style={styles.emptySub}>Tap + to capture a thought instantly</Text>
          </View>
        }
      />

      <AddNoteModal
        visible={addVisible}
        onClose={() => setAddVisible(false)}
        defaultCategory="every"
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
    paddingBottom: 16,
    gap: 12,
  },
  iconBadge: {
    width: 44,
    height: 44,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
  },
  screenTitle: {
    fontSize: 20,
    fontWeight: '800',
    color: Colors.textPrimary,
  },
  screenSub: { fontSize: 12, color: Colors.textSecondary, marginTop: 1 },
  addBtn: {
    marginLeft: 'auto',
    width: 38,
    height: 38,
    borderRadius: 12,
    backgroundColor: Colors.every + '20',
    alignItems: 'center',
    justifyContent: 'center',
  },
  list: { paddingHorizontal: 20, paddingBottom: 120 },
  empty: { alignItems: 'center', marginTop: 60, gap: 8 },
  emptyText: { fontSize: 16, fontWeight: '700', color: Colors.textSecondary },
  emptySub: { fontSize: 13, color: Colors.textSecondary, opacity: 0.7 },
});
