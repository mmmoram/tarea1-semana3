import React from 'react'
import { StyleSheet, View } from 'react-native';
import { HomeScreen } from './src/screens/HomeScreen';
import { DetailScreen } from './src/screens/DetailScreen';
import { EditScreen } from './src/screens/EditScreen';

const App = () => {
  return (
    <View style={styles.container}>
      <EditScreen/>
    </View>
  )
}

export default App;

const styles = StyleSheet.create({
  container:{
    flex:1
  }
})
