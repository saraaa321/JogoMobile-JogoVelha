import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Image } from 'react-native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { useNavigation } from '@react-navigation/native';
import { LinearGradient } from 'expo-linear-gradient';

type RootStackParamList = {
  Home: undefined;
  Tabuleiro: undefined;
  Regras: undefined;
};

type HomeScreenProp = NativeStackNavigationProp<RootStackParamList, 'Home'>;

export default function index() {
  const navigation = useNavigation<HomeScreenProp>();

  return (
    <LinearGradient
      colors={['#4B2070','#4B2070']}
      style={styles.container}
    >
      <Text style={styles.topTitle}>Jogo da Velha</Text>
      
      <View style={styles.logoSection}>
            <Image
            source={require('../../assets/images/logo.png')}
            style={styles.logo}
            resizeMode="contain"
            />
        
      </View>

      <View style={styles.buttonSection}>
        <TouchableOpacity
          style={[styles.button, styles.playButton]}
          onPress={() => navigation.navigate('Tabuleiro')}
        >
          <View style={styles.buttonContent}>
            <Text style={styles.buttonIcon}>🎮</Text>
            <Text style={styles.buttonText}>Iniciar Jogo</Text>
          </View>
        </TouchableOpacity>

        <TouchableOpacity
          style={[styles.button, styles.rulesButton]}
          onPress={() => navigation.navigate('Regras')}
        >
          <View style={styles.buttonContent}>
            <Text style={styles.buttonIcon}>📋</Text>
            <Text style={styles.buttonText}>Regras</Text>
          </View>
        </TouchableOpacity>
      </View>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 60,
    paddingHorizontal: 20,
  },
  topTitle: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#FFFFFF',
    textAlign: 'center',
    marginTop: 20,
  },
  logoSection: {
    alignItems: 'center',
    flex: 1,
    justifyContent: 'center',
  },

  logo: {
    width: 240,
    height: 240,
  },
  titleSection: {
    alignItems: 'center',
  },
  mainTitle: {
    fontSize: 42,
    fontWeight: 'bold',
    color: '#FFFFFF',
    textAlign: 'center',
    marginBottom: 8,
    textShadowColor: 'rgba(0, 0, 0, 0.3)',
    textShadowOffset: { width: 2, height: 2 },
    textShadowRadius: 4,
  },
  subtitle: {
    fontSize: 18,
    color: '#E5E7EB',
    textAlign: 'center',
    fontWeight: '300',
  },
  buttonSection: {
    width: '100%',
    alignItems: 'center',
    gap: 20,
  },
  button: {
    width: '80%',
    paddingVertical: 16,
    paddingHorizontal: 24,
    borderRadius: 25,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 8,
  },
  playButton: {
    backgroundColor: '#77C1DA',
  },
  rulesButton: {
    backgroundColor: '#77C1DA',
  },
  buttonContent: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 12,
  },
  buttonIcon: {
    fontSize: 24,
  },
  buttonText: {
    color: '#FFFFFF',
    fontSize: 20,
    fontWeight: '600',
    textAlign: 'center',
    // fontFamily: 'PressStart2P_400Regular',
  },
});
