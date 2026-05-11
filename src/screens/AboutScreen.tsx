import React from 'react';
import { View, Text } from 'react-native';
import { editStyles } from '../styles/appStyles'; // <-- Importamos los estilos correctos

export default function AboutScreen() {
  return (
    <View style={editStyles.container}>
      <View style={editStyles.card}>
        <Text style={editStyles.title}>Catálogo Tech v1.0</Text>
        <Text style={editStyles.subtitle}>App de demostración React Native</Text>
        
        <View style={editStyles.row}>
          <Text style={editStyles.label}>Integrante 1:</Text>
          <Text style={editStyles.value}>Manuel Marcelo</Text>
        </View>
        <View style={editStyles.row}>
          <Text style={editStyles.label}>Integrante 2:</Text>
          <Text style={editStyles.value}>Miranda</Text>
        </View>
        <View style={editStyles.row}>
          <Text style={editStyles.label}>Carrera:</Text>
          <Text style={editStyles.value}>Ing. Sistemas</Text>
        </View>
        <View style={editStyles.row}>
          <Text style={editStyles.label}>Materia:</Text>
          <Text style={editStyles.value}>Apps Móviles</Text>
        </View>
      </View>
    </View>
  );
}