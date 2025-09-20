import React from 'react';
import { TouchableOpacity, Text, StyleSheet } from 'react-native';
import { colors } from '../theme';

export default function CategoryPill({ label, active, onPress }) {
  return (
    <TouchableOpacity
      onPress={onPress}
      style={[styles.pill, active ? styles.active : styles.normal]}
      activeOpacity={0.9}
    >
      <Text style={[styles.text, active ? styles.textActive : styles.textNormal]}>
        {label}
      </Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  pill: {
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 999,
    borderWidth: 1,
    marginRight: 8
  },
  normal: { backgroundColor: '#fff', borderColor: colors.border },
  active: { backgroundColor: colors.primary, borderColor: colors.primaryDark },
  text: { fontWeight: '700' },
  textNormal: { color: colors.text },
  textActive: { color: '#fff' }
});
