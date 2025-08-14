import React from "react";
import { View, Text, TouchableOpacity, ScrollView, Image, StyleSheet } from "react-native";
import { useNavigation } from "@react-navigation/native";
import { LinearGradient } from "expo-linear-gradient";

export default function Regras() {
  const navigation = useNavigation();

  const voltarJogo = () => {
    navigation.goBack();
  };

  const retornarAoJogo = () => {
    navigation.navigate('Tabuleiro');
  };

  return (
    <ScrollView style={styles.container}>
      <LinearGradient
        colors={["#542DBE", "#6A48C6"]}
        style={styles.header}
      >
        <Text style={styles.titulo}>REGRAS</Text>

        <TouchableOpacity style={styles.voltarBtn} onPress={voltarJogo}>
          <Text style={styles.voltarBtnText}>Voltar</Text>
        </TouchableOpacity>
      </LinearGradient>

      <View style={styles.content}>
        <Text style={styles.subtitulo}>Instruções de Jogo</Text>

        <View style={styles.exemploContainer}>
          <View style={styles.logoSection}>
            <Image
              source={require('../../assets/images/regras.png')}
              style={styles.logo}
              resizeMode="contain"
            />
          </View>
        </View>

        <View style={styles.textoRegras}>
          <Text style={styles.paragrafo}>
            • Escolha os Símbolos: Um jogador será "X" e o outro será "O". Decidam quem começa.
          </Text>
          <Text style={styles.paragrafo}>
            • Alternem as Jogadas: Os jogadores se revezam colocando seu símbolo em uma das nove casas do tabuleiro.
          </Text>
          <Text style={styles.paragrafoDestaque}>
            Vitória: O primeiro jogador a conseguir essa sequência de três símbolos vence o jogo.
          </Text>
          <Text style={styles.paragrafoDestaque}>
            Empate (Velha): Se todas as nove casas forem preenchidas e nenhum jogador tiver conseguido três símbolos em linha, o jogo termina em empate.
          </Text>
        </View>

        <View style={styles.objetivoContainer}>
          <Text style={styles.objetivoTitulo}>Objetivo:</Text>
          <Text style={styles.objetivoDescricao}>
            O objetivo é conseguir três de seus símbolos em linha reta, horizontalmente, verticalmente ou diagonalmente.
          </Text>

          <View style={styles.logoSection}>
            <Image
              source={require('../../assets/images/ganharRegras.png')}
              style={styles.logo}
              resizeMode="contain"
            />
          </View>
        </View>

        <TouchableOpacity style={styles.retornarBtn} onPress={retornarAoJogo}>
          <Text style={styles.retornarBtnText}>Retornar ao jogo</Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#4B2070',
  },
  header: {
    paddingVertical: 25,
    paddingHorizontal: 20,
    alignItems: 'center',
    justifyContent: 'center',
    position: "relative"
  },
  titulo: {
    fontSize: 28,
    fontWeight: "bold",
    color: "white",
    letterSpacing: 1,
    textAlign: "center",
  },
  voltarBtn: {
    position: 'absolute',
    left: 20,
    top: 120,
    transform: [{ translateY: -15 }],
    backgroundColor: '#64DDDB',
    paddingVertical: 8,
    paddingHorizontal: 16,
    borderRadius: 20,
  },
  voltarBtnText: {
    color: 'white',
    fontWeight: 'bold',
  },
  content: {
    padding: 20,
  },
  subtitulo: {
    fontSize: 24,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 20,
    marginTop: 50,
    color: 'white',
    borderTopWidth: 3,
    borderTopColor: '#64DDDB',
  },
  exemploContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'center',
    gap: 20,
  },
  logoSection: {
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 20,
  },
  logo: {
    width: 240,
    height: 240,
  },
  textoRegras: {
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    padding: 20,
    borderRadius: 10,
    marginTop: 20,
  },
  paragrafo: {
    fontSize: 16,
    color: 'white',
    marginBottom: 10,
  },
  paragrafoDestaque: {
    fontSize: 16,
    color: 'white',
    fontWeight: 'bold',
    marginBottom: 10,
  },
  objetivoContainer: {
    marginTop: 20,
  },
  objetivoTitulo: {
    fontSize: 22,
    fontWeight: 'bold',
    color: 'white',
    textAlign: 'center',
    marginBottom: 10,
  },
  objetivoDescricao: {
    fontSize: 16,
    color: 'white',
    marginBottom: 15,
    paddingBottom: 20,
    borderBottomWidth: 3,
    borderBottomColor: '#64DDDB',
  },
  retornarBtn: {
    alignSelf: 'center',
    backgroundColor: '#64DDDB',
    paddingVertical: 15,
    paddingHorizontal: 30,
    borderRadius: 25,
    marginTop: 30,
  },
  retornarBtnText: {
    color: 'white',
    fontWeight: 'bold',
    fontSize: 18,
  },
});
