// src/components/MealCard.js
import React, { useState } from 'react';
import { TouchableOpacity, Image, Text, StyleSheet, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { colors } from '../theme';

export default function MealCard({ item, onPress }) {
  const [fav, setFav] = useState(false);
  const price = Math.floor(Math.random() * 60) + 25;

  return (
    <TouchableOpacity style={styles.card} onPress={onPress} activeOpacity={0.92}>
      {/* Contenedor relativo SOLO para la imagen y sus overlays */}
      <View style={styles.imageWrap}>
        <Image source={{ uri: item.strMealThumb }} style={styles.img} />

        {/* Badge arriba a la izquierda (no toca el título) */}
        <View style={styles.badge}>
          <Text style={styles.badgeText}>Q {price}</Text>
        </View>

        {/* Favorito arriba a la derecha */}
        <TouchableOpacity style={styles.heart} onPress={() => setFav(v => !v)}>
          <Ionicons name={fav ? 'heart' : 'heart-outline'} size={18} color={fav ? colors.accent : '#fff'} />
        </TouchableOpacity>
      </View>

      {/* Título va debajo, separado de la imagen */}
      <View style={styles.footer}>
        <Text numberOfLines={2} style={styles.title}>{item.strMeal}</Text>
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: colors.surface,
    borderWidth: 1, borderColor: colors.border,
    borderRadius: 16, overflow: 'hidden',
    margin: 6, flex: 1,
    elevation: 3, shadowColor: colors.shadow, shadowOpacity: 0.25, shadowRadius: 8
  },
  imageWrap: { position: 'relative', width: '100%', height: 140 },
  img: { width: '100%', height: '100%' },

  // overlays dentro de la imagen (no pisan el título)
  badge: {
    position: 'absolute', top: 8, left: 8,
    backgroundColor: '#fff',
    paddingHorizontal: 10, paddingVertical: 6,
    borderRadius: 999, elevation: 2
  },
  badgeText: { color: colors.accent, fontWeight: '900', fontSize: 12 },
  heart: {
    position: 'absolute', top: 8, right: 8,
    backgroundColor: 'rgba(0,0,0,.35)', padding: 6, borderRadius: 999
  },

  footer: { padding: 10 },
  title: { fontWeight: '800', color: colors.text, fontSize: 14, lineHeight: 18 }
});


