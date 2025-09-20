import React, { useEffect, useLayoutEffect, useState } from 'react';
import { View, FlatList, ActivityIndicator, StyleSheet } from 'react-native';
import { getMealsByCategory } from '../services/api';
import MealCard from '../components/MealCard';
import { colors } from '../theme';

export default function MealsScreen({ route, navigation }) {
  const { category } = route.params;
  const [meals, setMeals] = useState([]);
  const [loading, setLoading] = useState(true);

  useLayoutEffect(() => {
    navigation.setOptions({ title: `Recetas: ${category}` });
  }, [category]);

  useEffect(() => {
    (async () => {
      try {
        const res = await getMealsByCategory(category);
        setMeals(res.meals ?? []);
      } catch (e) {
        console.warn(e.message);
      } finally {
        setLoading(false);
      }
    })();
  }, [category]);

  if (loading) return <View style={styles.center}><ActivityIndicator size="large" /></View>;

  return (
    <View style={styles.container}>
      <FlatList
        numColumns={2}
        data={meals}
        keyExtractor={(it) => it.idMeal}
        renderItem={({ item }) => (
          <MealCard
            item={item}
            onPress={() => navigation.navigate('Detalle', { idMeal: item.idMeal, name: item.strMeal })}
          />
        )}
        contentContainerStyle={{ paddingHorizontal: 6, paddingVertical: 8 }}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.bg },
  center: { flex: 1, alignItems: 'center', justifyContent: 'center' }
});
