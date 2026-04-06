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

export default function FireScreen() {
  const { getNotesByCategory } = useNotes();
  const [addVisible, setAddVisible] = useState(false);
  const notes = getNotesByCategory('fire');

  return (
    <View style={styles.root}>
      <Header />

      {/* Banner */}
      <View style={styles.banner}>
        <View style={styles.bannerLeft}>
          <View style={[styles.iconBadge, { backgroundColor: Colors.fire + '20' }]}>
            <Ionicons name="flame" size={20} color={Colors.fire} />
          </View>
          <View>
            <Text style={styles.screenTitle}>Fire Zone</Text>
            <Text style={styles.screenSub}>{notes.length} urgent tasks</Text>
          </View>
        </View>
        <TouchableOpacity style={styles.addBtn} onPress={() => setAddVisible(true)}>
          <Ionicons name="add" size={20} color={Colors.fire} />
        </TouchableOpacity>
      </View>

      {/* Urgency notice */}
      {notes.length > 0 && (
        <View style={styles.urgencyBar}>
          <Ionicons name="warning" size={13} color={Colors.fire} />
          <Text style={styles.urgencyText}>
            {notes.length} item{notes.length !== 1 ? 's' : ''} need your attention
          </Text>
        </View>
      )}

      <FlatList
        data={notes}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => <NoteCard note={item} />}
        contentContainerStyle={styles.list}
        showsVerticalScrollIndicator={false}
        ListEmptyComponent={
          <View style={styles.empty}>
            <Ionicons name="flame-outline" size={48} color={Colors.fire + '50'} />
            <Text style={styles.emptyText}>Fire Zone is clear 🎉</Text>
            <Text style={styles.emptySub}>No urgent tasks right now</Text>
          </View>
        }
      />

      <AddNoteModal
        visible={addVisible}
        onClose={() => setAddVisible(false)}
        defaultCategory="fire"
      />
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: Colors.background },
  banner: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    paddingBottom: 14,
  },
  bannerLeft: { flexDirection: 'row', alignItems: 'center', gap: 12 },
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
    width: 38,
    height: 38,
    borderRadius: 12,
    backgroundColor: Colors.fire + '20',
    alignItems: 'center',
    justifyContent: 'center',
  },
  urgencyBar: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    marginHorizontal: 20,
    marginBottom: 12,
    backgroundColor: Colors.fire + '18',
    borderWidth: 1,
    borderColor: Colors.fire + '40',
    borderRadius: 10,
    paddingHorizontal: 12,
    paddingVertical: 8,
  },
  urgencyText: { fontSize: 12, color: Colors.fire, fontWeight: '600' },
  list: { paddingHorizontal: 20, paddingBottom: 120 },
  empty: { alignItems: 'center', marginTop: 60, gap: 8 },
  emptyText: { fontSize: 16, fontWeight: '700', color: Colors.textSecondary },
  emptySub: { fontSize: 13, color: Colors.textSecondary, opacity: 0.7 },
});
