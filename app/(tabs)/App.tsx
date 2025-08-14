import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { useFonts, PressStart2P_400Regular } from '@expo-google-fonts/press-start-2p';
import AppLoading from 'expo-app-loading';
import index from './index';
import Tabuleiro from './Tabuleiro';
import Regras from './Regras';

const Stack = createNativeStackNavigator();

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator initialRouteName="Home">
        <Stack.Screen name="Home" component={index} options={{ title: 'Tela Inicial' }} />
        <Stack.Screen name="Tabuleiro" component={Tabuleiro} />
        <Stack.Screen name="Regras" component={Regras} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
