import React from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import { useRoute, useNavigation, RouteProp } from '@react-navigation/native';
import { CatalogStackParamList } from '../navigation/typesNavigation';
import { detailStyles } from '../styles/appStyles';

type DetailRouteProp = RouteProp<CatalogStackParamList, 'Detail'>;

export default function DetailScreen() {
  const route = useRoute<DetailRouteProp>();
  const navigation = useNavigation();
  

  const { item } = route.params;

  return (
    <View style={detailStyles.container}>

      <View style={detailStyles.hero}>
        <Text style={detailStyles.image}>{item.image}</Text>
        <Text style={detailStyles.name}>{item.name}</Text>
      </View>

      <View style={detailStyles.card}>
        <Text style={detailStyles.description}>{item.description}</Text>
      </View>

   
      <View style={detailStyles.actions}>
        <TouchableOpacity 
          style={detailStyles.btnSecondary} 
          onPress={() => navigation.goBack()}
        >
          <Text style={detailStyles.btnSecondaryText}>Volver al catálogo</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}