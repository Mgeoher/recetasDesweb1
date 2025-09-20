import React from 'react';
import { View, Text, StyleSheet, Image, TextInput } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { colors } from '../theme';

export default function HeaderHero({ value, onChangeText }) {
  return (
    <View style={styles.wrap}>
      <LinearGradient
        colors={[colors.primary, colors.primaryDark]}
        start={{ x: 0, y: 0 }} end={{ x: 1, y: 1 }}
        style={styles.hero}
      >
        <View style={styles.row}>
          <View>
            <Text style={styles.brand}>Recetas</Text>
            <Text style={styles.subtitle}>Descubre tu próximo platillo</Text>
          </View>
          <Image
            source={{ uri: 'https://i.imgur.com/0S2zKZC.png' }}
            style={styles.logo}
          />
        </View>

        <View style={styles.inputWrap}>
          <Ionicons name="search" size={18} color="#fff" />
          <TextInput
            placeholder="Buscar receta o categoría…"
            placeholderTextColor="#fff"
            value={value}
            onChangeText={onChangeText}
            style={styles.input}
          />
        </View>
      </LinearGradient>
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: { backgroundColor: colors.bg },
  hero: {
    borderBottomLeftRadius: 28, borderBottomRightRadius: 28,
    paddingTop: 26, paddingBottom: 18, paddingHorizontal: 16
  },
  row: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  brand: { color: '#fff', fontSize: 28, fontFamily: 'Poppins_800ExtraBold' },
  subtitle: { color: '#fff', opacity: 0.9, marginTop: 2, fontFamily: 'Poppins_400Regular' },
  logo: { width: 48, height: 48, borderRadius: 12, borderWidth: 2, borderColor: 'rgba(255,255,255,0.7)' },
  inputWrap: {
    marginTop: 14, flexDirection: 'row', alignItems: 'center', gap: 8,
    backgroundColor: 'rgba(255,255,255,0.18)', borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.35)', paddingHorizontal: 12,
    paddingVertical: 10, borderRadius: 14
  },
  input: { color: '#fff', fontFamily: 'Poppins_600SemiBold', flex: 1 }
});
