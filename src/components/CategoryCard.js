// src/components/CategoryCard.js
import React from 'react';
import { TouchableOpacity, Image, Text, StyleSheet, View } from 'react-native';
import { colors } from '../theme';

export default function CategoryCard({ item, onPress }) {
  return (
    <TouchableOpacity style={styles.card} onPress={onPress} activeOpacity={0.92}>
      <Image source={{ uri: item.strCategoryThumb }} style={styles.img} />
      <View style={styles.info}>
        <Text style={styles.title}>{item.strCategory}</Text>
        <Text numberOfLines={2} style={styles.desc}>{item.strCategoryDescription}</Text>
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: colors.surface, borderWidth: 1, borderColor: colors.border,
    borderRadius: 20, overflow: 'hidden', marginBottom: 14,
    elevation: 2, shadowColor: colors.shadow, shadowOpacity: .2, shadowRadius: 10
  },
  img: { width: '100%', height: 180 },
  info: { padding: 14 },
  title: { fontSize: 22, fontFamily: 'Poppins_800ExtraBold', color: colors.text },
  desc: { marginTop: 6, fontSize: 12, color: colors.muted, fontFamily: 'Poppins_400Regular' }
});

