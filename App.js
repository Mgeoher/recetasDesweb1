// App.js
import React from 'react';
import { StatusBar } from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { useFonts, Poppins_400Regular, Poppins_600SemiBold, Poppins_700Bold, Poppins_800ExtraBold } from '@expo-google-fonts/poppins';

import CategoriesScreen from './src/screens/CategoriesScreen';
import MealsScreen from './src/screens/MealsScreen';
import MealDetailScreen from './src/screens/MealDetailScreen';
import { colors } from './src/theme';

const Stack = createNativeStackNavigator();

export default function App() {
  const [loaded] = useFonts({
    Poppins_400Regular,
    Poppins_600SemiBold,
    Poppins_700Bold,
    Poppins_800ExtraBold
  });
  if (!loaded) return null;

  return (
    <NavigationContainer>
      <StatusBar barStyle="light-content" backgroundColor={colors.primaryDark} />
      <Stack.Navigator
        initialRouteName="Home"
        screenOptions={{
          headerStyle: { backgroundColor: colors.primaryDark },
          headerTintColor: '#fff',
          headerTitleStyle: { fontFamily: 'Poppins_800ExtraBold', letterSpacing: .3 },
          contentStyle: { backgroundColor: colors.bg }
        }}
      >
        <Stack.Screen name="Home" component={CategoriesScreen} options={{ headerShown: false }} />
        <Stack.Screen name="Recetas" component={MealsScreen} options={{ title: 'Recetas' }} />
        <Stack.Screen name="Detalle" component={MealDetailScreen} options={{ title: 'Detalle' }} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}

