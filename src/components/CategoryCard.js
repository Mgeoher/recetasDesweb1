import React from 'react';
import { TouchableOpacity, Image, Text, StyleSheet, View } from 'react-native';
import { colors } from '../theme';

export default function CategoryCard({ item, onPress }) {
  return (
    <TouchableOpacity style={styles.card} onPress={onPress}>
      <Image source={{ uri: item.strCategoryThumb }} style={styles.img} />
      <View style={styles.info}>
        <Text style={styles.title}>{item.strCategory}</Text>
        <Text numberOfLines={2} style={styles.desc}>
          {item.strCategoryDescription}
        </Text>
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: colors.card,
    borderRadius: 14,
    overflow: 'hidden',
    marginBottom: 12,
    elevation: 2
  },
  img: { width: '100%', height: 140 },
  info: { padding: 10 },
  title: { fontSize: 18, fontWeight: '700', color: colors.text },
  desc: { marginTop: 4, fontSize: 12, color: colors.muted }
});
