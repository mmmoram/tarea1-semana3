import React from 'react';
import { Text } from 'react-native';
import { createStackNavigator } from '@react-navigation/stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';

import HomeScreen from '../screens/HomeScreen';
import DetailScreen from '../screens/DetailScreen';
import AboutScreen from '../screens/AboutScreen';
import { CatalogStackParamList, RootTabParamList } from './typesNavigation';

// Aquí es donde le decimos a TypeScript qué nombres son válidos (<...>)
const Stack = createStackNavigator<CatalogStackParamList>();
const Tab = createBottomTabNavigator<RootTabParamList>();

const CatalogStack = () => (
  <Stack.Navigator>
    <Stack.Screen name="Home" component={HomeScreen} options={{ title: 'Catálogo' }} />
    <Stack.Screen name="Detail" component={DetailScreen} options={{ title: 'Detalle' }} />
  </Stack.Navigator>
);

export default function StackNavigator() {
  return (
    <Tab.Navigator screenOptions={{ headerShown: false, tabBarActiveTintColor: '#0EA5E9' }}>
      <Tab.Screen 
        name="CatalogTab" 
        component={CatalogStack} 
        options={{ 
          tabBarLabel: 'Catálogo',
          tabBarIcon: () => <Text style={{fontSize: 20}}>📑</Text>
        }} 
      />
      <Tab.Screen 
        name="About" 
        component={AboutScreen} 
        options={{ 
          headerShown: true,
          title: 'Acerca de',
          tabBarLabel: 'Acerca de',
          tabBarIcon: () => <Text style={{fontSize: 20}}>ℹ️</Text>
        }} 
      />
    </Tab.Navigator>
  );
}