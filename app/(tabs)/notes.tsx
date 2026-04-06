import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  TouchableOpacity,
  TextInput,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Colors } from '../../constants/colors';
import { useNotes } from '../../contexts/NotesContext';
import Header from '../../components/Header';
import NoteCard from '../../components/NoteCard';
import AddNoteModal from '../../components/AddNoteModal';

export default function NotesScreen() {
  const { getNotesByCategory } = useNotes();
  const [addVisible, setAddVisible] = useState(false);
  const [search, setSearch] = useState('');
  const allNotes = getNotesByCategory('notes');
  const filtered = search.trim()
    ? allNotes.filter(
        (n) =>
          n.title.toLowerCase().includes(search.toLowerCase()) ||
          n.content.toLowerCase().includes(search.toLowerCase())
      )
    : allNotes;

  return (
    <View style={styles.root}>
      <Header />

      <View style={styles.titleRow}>
        <View style={[styles.iconBadge, { backgroundColor: Colors.notes + '20' }]}>
          <Ionicons name="document-text" size={18} color={Colors.notes} />
        </View>
        <View>
          <Text style={styles.screenTitle}>Notes</Text>
          <Text style={styles.screenSub}>{allNotes.length} general notes</Text>
        </View>
        <TouchableOpacity style={styles.addBtn} onPress={() => setAddVisible(true)}>
          <Ionicons name="add" size={20} color={Colors.notes} />
        </TouchableOpacity>
      </View>

      {/* Search bar */}
      <View style={styles.searchBar}>
        <Ionicons name="search-outline" size={16} color={Colors.textSecondary} />
        <TextInput
          style={styles.searchInput}
          placeholder="Search notes..."
          placeholderTextColor={Colors.textSecondary}
          value={search}
          onChangeText={setSearch}
          returnKeyType="search"
        />
        {search.length > 0 && (
          <TouchableOpacity onPress={() => setSearch('')}>
            <Ionicons name="close-circle" size={16} color={Colors.textSecondary} />
          </TouchableOpacity>
        )}
      </View>

      <FlatList
        data={filtered}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => <NoteCard note={item} />}
        contentContainerStyle={styles.list}
        showsVerticalScrollIndicator={false}
        ListEmptyComponent={
          <View style={styles.empty}>
            <Ionicons
              name="document-text-outline"
              size={48}
              color={Colors.notes + '50'}
            />
            <Text style={styles.emptyText}>
              {search ? 'No results found' : 'No notes yet'}
            </Text>
            <Text style={styles.emptySub}>
              {search ? 'Try a different search term' : 'Start writing your general notes'}
            </Text>
          </View>
        }
      />

      <AddNoteModal
        visible={addVisible}
        onClose={() => setAddVisible(false)}
        defaultCategory="notes"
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
    backgroundColor: Colors.notes + '20',
    alignItems: 'center',
    justifyContent: 'center',
  },
  searchBar: {
    flexDirection: 'row',
    alignItems: 'center',
    marginHorizontal: 20,
    marginBottom: 14,
    backgroundColor: Colors.surface,
    borderRadius: 14,
    paddingHorizontal: 14,
    paddingVertical: 10,
    gap: 10,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  searchInput: {
    flex: 1,
    fontSize: 14,
    color: Colors.textPrimary,
  },
  list: { paddingHorizontal: 20, paddingBottom: 120 },
  empty: { alignItems: 'center', marginTop: 60, gap: 8 },
  emptyText: { fontSize: 16, fontWeight: '700', color: Colors.textSecondary },
  emptySub: { fontSize: 13, color: Colors.textSecondary, opacity: 0.7 },
});
