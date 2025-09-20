import React, { useEffect, useState } from 'react';
import { View, FlatList, ActivityIndicator, RefreshControl, StyleSheet, Text } from 'react-native';
import { getCategories } from '../services/api';
import CategoryCard from '../components/CategoryCard';
import CategoryPill from '../components/CategoryPill';
import HeaderHero from '../components/HeaderHero';
import { colors } from '../theme';

export default function CategoriesScreen({ navigation }) {
  const [all, setAll] = useState([]);
  const [filtered, setFiltered] = useState([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [query, setQuery] = useState('');
  const [active, setActive] = useState('Todas');

  const load = async () => {
    try {
      setLoading(true);
      const res = await getCategories();
      setAll(res.categories ?? []);
      setFiltered(res.categories ?? []);
      setActive('Todas');
      setQuery('');
    } finally { setLoading(false); }
  };

  useEffect(() => { load(); }, []);

  const onRefresh = async () => { setRefreshing(true); await load(); setRefreshing(false); };

  const pills = ['Todas', 'Beef', 'Chicken', 'Dessert', 'Pasta', 'Seafood'];

  const applyFilter = (label) => {
    setActive(label);
    if (label === 'Todas') { setFiltered(all); return; }
    setFiltered(all.filter(c => c.strCategory.toLowerCase() === label.toLowerCase()));
  };

  const onSearch = (text) => {
    setQuery(text);
    const t = text.toLowerCase();
    setFiltered(all.filter(c =>
      c.strCategory.toLowerCase().includes(t) ||
      (c.strCategoryDescription || '').toLowerCase().includes(t)
    ));
  };

  if (loading) return <View style={styles.center}><ActivityIndicator size="large" color={colors.primary} /></View>;

  return (
    <View style={styles.container}>
      <FlatList
        data={filtered}
        keyExtractor={(it) => it.idCategory}
        renderItem={({ item }) => (
          <CategoryCard
            item={item}
            onPress={() => navigation.navigate('Recetas', { category: item.strCategory })}
          />
        )}
        ListHeaderComponent={
          <View>
            <HeaderHero value={query} onChangeText={onSearch} />
            <View style={styles.pillsRow}>
              <FlatList
                horizontal
                showsHorizontalScrollIndicator={false}
                data={pills}
                keyExtractor={(x) => x}
                renderItem={({ item }) => (
                  <CategoryPill
                    label={item}
                    active={active === item}
                    onPress={() => applyFilter(item)}
                  />
                )}
                contentContainerStyle={{ paddingHorizontal: 12 }}
              />
            </View>

            <View style={{ paddingHorizontal: 12, paddingTop: 8, paddingBottom: 6 }}>
              <Text style={{ color: colors.text, fontSize: 20, fontWeight: '900' }}>
                Categorías
              </Text>
            </View>
          </View>
        }
        refreshControl={<RefreshControl refreshing={refreshing} onRefresh={onRefresh} tintColor={colors.primary} />}
        contentContainerStyle={{ paddingHorizontal: 12, paddingBottom: 16 }}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.bg },
  center: { flex: 1, alignItems: 'center', justifyContent: 'center', backgroundColor: colors.bg },
  pillsRow: { paddingTop: 10, paddingBottom: 4, backgroundColor: colors.bg }
});

