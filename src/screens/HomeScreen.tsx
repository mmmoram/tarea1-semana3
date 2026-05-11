import React from 'react';
import { View, Text, FlatList, TouchableOpacity } from 'react-native';
import { StackNavigationProp } from '@react-navigation/stack';
import { CatalogStackParamList } from '../navigation/typesNavigation';
import { CATALOG_DATA } from '../data/catalog';
import { studentCardStyles, homeStyles } from '../styles/appStyles';

type Props = { navigation: StackNavigationProp<CatalogStackParamList, 'Home'> };

export default function HomeScreen({ navigation }: Props) {
  return (
    <View style={homeStyles.container}>
      <FlatList
        data={CATALOG_DATA}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <TouchableOpacity 
            style={studentCardStyles.card} 
            onPress={() => navigation.navigate('Detail', { item })}
          >
            <Text style={studentCardStyles.image}>{item.image}</Text>
            <View style={studentCardStyles.info}>
              <Text style={studentCardStyles.name}>{item.name}</Text>
              <Text style={studentCardStyles.description} numberOfLines={1}>{item.description}</Text>
            </View>
          </TouchableOpacity>
        )}
      />
    </View>
  );
}