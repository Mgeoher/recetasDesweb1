import React, { useEffect, useLayoutEffect, useState } from 'react';
import { View, Text, Image, ScrollView, StyleSheet, ActivityIndicator } from 'react-native';
import { getMealById } from '../services/api';
import { colors } from '../theme';

export default function MealDetailScreen({ route, navigation }) {
  const { idMeal, name } = route.params;
  const [meal, setMeal] = useState(null);

  useLayoutEffect(() => {
    navigation.setOptions({ title: name ?? 'Detalle' });
  }, [name]);

  useEffect(() => {
    (async () => {
      const res = await getMealById(idMeal);
      setMeal(res.meals?.[0]);
    })();
  }, [idMeal]);

  if (!meal) return <View style={styles.center}><ActivityIndicator size="large" /></View>;

  const ingredients = [];
  for (let i = 1; i <= 20; i++) {
    const ing = meal[`strIngredient${i}`];
    const mea = meal[`strMeasure${i}`];
    if (ing && ing.trim()) ingredients.push(`${ing} ${mea ? `- ${mea}` : ''}`);
  }

  return (
    <ScrollView style={styles.container} contentContainerStyle={{ padding: 12 }}>
      <Image source={{ uri: meal.strMealThumb }} style={styles.img} />
      <Text style={styles.title}>{meal.strMeal}</Text>
      <Text style={styles.meta}>{meal.strArea} • {meal.strCategory}</Text>

      <Text style={styles.section}>Ingredientes</Text>
      {ingredients.map((x, i) => (<Text key={i} style={styles.item}>• {x}</Text>))}

      <Text style={styles.section}>Instrucciones</Text>
      <Text style={styles.body}>{meal.strInstructions}</Text>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.bg },
  center: { flex: 1, alignItems: 'center', justifyContent: 'center' },
  img: { width: '100%', height: 220, borderRadius: 12, marginBottom: 12 },
  title: { fontSize: 22, fontWeight: '800', color: colors.text },
  meta: { color: colors.muted, marginBottom: 10 },
  section: { marginTop: 12, fontSize: 18, fontWeight: '700', color: colors.text },
  item: { marginTop: 6, color: colors.text },
  body: { marginTop: 8, lineHeight: 20, color: colors.text }
});
