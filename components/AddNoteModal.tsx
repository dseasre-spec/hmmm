import React, { useState, useEffect } from 'react';
import {
  Modal,
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  Animated,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Colors, CategoryColors, CategoryLabels, CategoryIcons } from '../constants/colors';
import { useNotes, Category } from '../contexts/NotesContext';

interface Props {
  visible: boolean;
  onClose: () => void;
  defaultCategory?: Category;
}

const CATEGORIES: Category[] = ['every', 'fire', 'ideas', 'notes'];

export default function AddNoteModal({ visible, onClose, defaultCategory = 'every' }: Props) {
  const { addNote } = useNotes();
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [category, setCategory] = useState<Category>(defaultCategory);
  const slideAnim = React.useRef(new Animated.Value(300)).current;

  useEffect(() => {
    if (visible) {
      setTitle('');
      setContent('');
      setCategory(defaultCategory);
      Animated.spring(slideAnim, {
        toValue: 0,
        tension: 65,
        friction: 11,
        useNativeDriver: true,
      }).start();
    } else {
      Animated.timing(slideAnim, {
        toValue: 300,
        duration: 200,
        useNativeDriver: true,
      }).start();
    }
  }, [visible]);

  const handleSave = () => {
    if (!title.trim() && !content.trim()) return;
    addNote(title.trim() || 'Untitled', content.trim(), category);
    onClose();
  };

  const accentColor = CategoryColors[category];

  return (
    <Modal visible={visible} transparent animationType="fade" onRequestClose={onClose}>
      <TouchableOpacity style={styles.backdrop} activeOpacity={1} onPress={onClose} />
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        style={styles.kvContainer}
        pointerEvents="box-none"
      >
        <Animated.View style={[styles.sheet, { transform: [{ translateY: slideAnim }] }]}>
          {/* Handle */}
          <View style={styles.handle} />

          {/* Header */}
          <View style={styles.sheetHeader}>
            <Text style={styles.sheetTitle}>New Note</Text>
            <TouchableOpacity style={styles.closeBtn} onPress={onClose}>
              <Ionicons name="close" size={20} color={Colors.textSecondary} />
            </TouchableOpacity>
          </View>

          {/* Category Selector */}
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            style={styles.catScroll}
            contentContainerStyle={styles.catContent}
          >
            {CATEGORIES.map((cat) => {
              const isActive = cat === category;
              const color = CategoryColors[cat];
              return (
                <TouchableOpacity
                  key={cat}
                  style={[
                    styles.catChip,
                    isActive && { backgroundColor: color, borderColor: color },
                    !isActive && { borderColor: color + '50' },
                  ]}
                  onPress={() => setCategory(cat)}
                >
                  <Ionicons
                    name={CategoryIcons[cat] as any}
                    size={13}
                    color={isActive ? Colors.textDark : color}
                  />
                  <Text style={[styles.catLabel, isActive && { color: Colors.textDark }]}>
                    {CategoryLabels[cat]}
                  </Text>
                </TouchableOpacity>
              );
            })}
          </ScrollView>

          {/* Title */}
          <View style={[styles.inputContainer, { borderBottomColor: accentColor + '40' }]}>
            <TextInput
              style={styles.titleInput}
              placeholder="Note title..."
              placeholderTextColor={Colors.textSecondary}
              value={title}
              onChangeText={setTitle}
              maxLength={80}
              returnKeyType="next"
            />
          </View>

          {/* Content */}
          <TextInput
            style={styles.contentInput}
            placeholder="Write your note here..."
            placeholderTextColor={Colors.textSecondary}
            value={content}
            onChangeText={setContent}
            multiline
            textAlignVertical="top"
            maxLength={1000}
          />

          {/* Save Button */}
          <TouchableOpacity
            style={[styles.saveBtn, { backgroundColor: accentColor }]}
            onPress={handleSave}
            activeOpacity={0.85}
          >
            <Ionicons name="checkmark" size={18} color={Colors.textDark} />
            <Text style={styles.saveBtnText}>Save Note</Text>
          </TouchableOpacity>
        </Animated.View>
      </KeyboardAvoidingView>
    </Modal>
  );
}

const styles = StyleSheet.create({
  backdrop: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(0,0,0,0.65)',
  },
  kvContainer: {
    flex: 1,
    justifyContent: 'flex-end',
  },
  sheet: {
    backgroundColor: Colors.surface,
    borderTopLeftRadius: 28,
    borderTopRightRadius: 28,
    paddingHorizontal: 20,
    paddingBottom: Platform.OS === 'ios' ? 36 : 24,
    maxHeight: '80%',
  },
  handle: {
    width: 40,
    height: 4,
    borderRadius: 2,
    backgroundColor: Colors.border,
    alignSelf: 'center',
    marginTop: 12,
    marginBottom: 6,
  },
  sheetHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 12,
  },
  sheetTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: Colors.textPrimary,
  },
  closeBtn: {
    width: 34,
    height: 34,
    borderRadius: 10,
    backgroundColor: Colors.surfaceLight,
    alignItems: 'center',
    justifyContent: 'center',
  },
  catScroll: {
    marginBottom: 16,
  },
  catContent: {
    gap: 8,
    paddingRight: 4,
  },
  catChip: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    paddingHorizontal: 12,
    paddingVertical: 7,
    borderRadius: 20,
    borderWidth: 1.5,
    backgroundColor: 'transparent',
  },
  catLabel: {
    fontSize: 12,
    fontWeight: '600',
    color: Colors.textSecondary,
  },
  inputContainer: {
    borderBottomWidth: 1,
    marginBottom: 12,
  },
  titleInput: {
    fontSize: 17,
    fontWeight: '600',
    color: Colors.textPrimary,
    paddingVertical: 10,
  },
  contentInput: {
    fontSize: 15,
    color: Colors.textPrimary,
    minHeight: 100,
    paddingVertical: 8,
    lineHeight: 22,
    marginBottom: 16,
  },
  saveBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    height: 50,
    borderRadius: 16,
    marginTop: 4,
  },
  saveBtnText: {
    fontSize: 16,
    fontWeight: '700',
    color: Colors.textDark,
  },
});
