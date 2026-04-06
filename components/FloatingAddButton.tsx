import React, { useState } from 'react';
import {
  TouchableOpacity,
  StyleSheet,
  Animated,
  View,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Colors } from '../constants/colors';
import AddNoteModal from './AddNoteModal';

export default function FloatingAddButton() {
  const [modalVisible, setModalVisible] = useState(false);
  const scale = React.useRef(new Animated.Value(1)).current;

  const onPressIn = () => {
    Animated.spring(scale, { toValue: 0.92, useNativeDriver: true }).start();
  };
  const onPressOut = () => {
    Animated.spring(scale, { toValue: 1, useNativeDriver: true }).start();
  };

  return (
    <>
      <Animated.View style={[styles.wrapper, { transform: [{ scale }] }]}>
        <TouchableOpacity
          style={styles.button}
          onPress={() => setModalVisible(true)}
          onPressIn={onPressIn}
          onPressOut={onPressOut}
          activeOpacity={1}
        >
          {/* Glow ring */}
          <View style={styles.glowRing} />
          <Ionicons name="add" size={30} color={Colors.textDark} />
        </TouchableOpacity>
      </Animated.View>

      <AddNoteModal
        visible={modalVisible}
        onClose={() => setModalVisible(false)}
        defaultCategory="every"
      />
    </>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    position: 'absolute',
    bottom: 90,
    alignSelf: 'center',
    zIndex: 100,
  },
  button: {
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: Colors.accent,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: Colors.accent,
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.5,
    shadowRadius: 12,
    elevation: 10,
  },
  glowRing: {
    position: 'absolute',
    width: 72,
    height: 72,
    borderRadius: 36,
    borderWidth: 1.5,
    borderColor: `${Colors.accent}50`,
  },
});
