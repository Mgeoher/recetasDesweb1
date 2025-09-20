import React from 'react';
import { TouchableOpacity, Image, Text, StyleSheet, View } from 'react-native';
import { colors } from '../theme';

export default function MealCard({ item, onPress }) {
  return (
    <TouchableOpacity style={styles.card} onPress={onPress}>
      <Image source={{ uri: item.strMealThumb }} style={styles.img} />
      <View style={styles.footer}>
        <Text numberOfLines={2} style={styles.title}>{item.strMeal}</Text>
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: colors.card,
    borderRadius: 12,
    overflow: 'hidden',
    margin: 6,
    flex: 1,
    elevation: 2
  },
  img: { width: '100%', height: 120 },
  footer: { padding: 8 },
  title: { fontWeight: '600', color: colors.text }
});
