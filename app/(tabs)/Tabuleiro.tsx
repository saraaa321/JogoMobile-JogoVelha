import React, { useState } from "react";
import { View, Text, TouchableOpacity,  } from "react-native";
import { useNavigation } from "@react-navigation/native";
import { LinearGradient } from "expo-linear-gradient";
import { getBackgroundColorAsync } from "expo-system-ui";


export default function Tabuleiro() {
  const [tabuleiro, setTabuleiro] = useState(Array(9).fill(null));
  const [jogadorAtual, setJogadorAtual] = useState("X");
  const [mensagem, setMensagem] = useState("");
  const [corMensagem, setCorMensagem] = useState("black");
  const [placares, setPlacares] = useState({ X: 0, O: 0 });

  const vermelho = "#DF3333";
  const verde = "#52D358";

  const verificarVencedor = (tabuleiroAtual) => {
    const combinacoesVitoriais = [
      [0, 1, 2],
      [3, 4, 5],
      [6, 7, 8],
      [0, 3, 6],
      [1, 4, 7],
      [2, 5, 8],
      [0, 4, 8],
      [2, 4, 6],
    ];

    for (let i = 0; i < combinacoesVitoriais.length; i++) {
      const [a, b, c] = combinacoesVitoriais[i];
      if (
        tabuleiroAtual[a] &&
        tabuleiroAtual[a] === tabuleiroAtual[b] &&
        tabuleiroAtual[a] === tabuleiroAtual[c]
      ) {
        return tabuleiroAtual[a];
      }
    }
    return null;
  };

  const TrocarBotao = (index) => {
    if (tabuleiro[index] !== null || mensagem) return;

    const novoTabuleiro = [...tabuleiro];
    novoTabuleiro[index] = jogadorAtual;
    setTabuleiro(novoTabuleiro);

    const vencedor = verificarVencedor(novoTabuleiro);
    if (vencedor) {
      setMensagem(`Jogador ${vencedor} venceu!`);
      setCorMensagem(vencedor === "X" ? vermelho : verde);

      setPlacares((prev) => ({
        ...prev,
        [vencedor]: prev[vencedor] + 1,
      }));

      return;
    }

    if (novoTabuleiro.every((celula) => celula !== null)) {
      setMensagem("Empate!");
      setCorMensagem("black");
      return;
    }

    setJogadorAtual(jogadorAtual === "X" ? "O" : "X");
  };

  const resetarJogo = () => {
    setTabuleiro(Array(9).fill(null));
    setJogadorAtual("X");
    setMensagem("");
    setCorMensagem("black");
  };

  const zerarPlacar = () => {
    setPlacares({ X: 0, O: 0 });
    resetarJogo();
  };

  const navigation = useNavigation();

  const voltarJogo = () => {
    navigation.goBack();
  };

  return (
    <div style={styles.container}>
            <LinearGradient
        colors={["#542DBE", "#6A48C6"]}
        style={styles.header}
      >
        <TouchableOpacity style={styles.voltarBtn} onPress={voltarJogo}>
          <Text style={styles.voltarBtnText}>Voltar</Text>
        </TouchableOpacity>

        <Text style={styles.titulo}>JOGO DA VELHA</Text>
      </LinearGradient>


      <div style={styles.placarContainer}>
        <h2 style={styles.placarTitulo}>Placar dos Jogadores</h2>

        <div style={styles.placares}>
          <div style={styles.placarItem}>
            <span
              style={{ ...styles.placarNumero, backgroundColor: "#4CAF50" }}
            >
              {placares.O}
            </span>
          </div>

          <div style={styles.separador}>|</div>

          <div style={styles.placarItem}>
            <span
              style={{ ...styles.placarNumero, backgroundColor: "#f44336" }}
            >
              {placares.X}
            </span>
          </div>
        </div>
      </div>

      <div style={styles.tabuleiroContainer}>
        {[0, 1, 2].map((linha) => (
          <div key={linha} style={styles.linha}>
            {[0, 1, 2].map((coluna) => {
              const i = linha * 3 + coluna;
              return (
                <button
                  key={i}
                  style={styles.botao}
                  onClick={() => TrocarBotao(i)}
                >
                  <span
                    style={{
                      ...styles.texto,
                      color: tabuleiro[i] === "X" ? vermelho : verde,
                    }}
                  >
                    {tabuleiro[i]}
                  </span>
                </button>
              );
            })}
          </div>
        ))}
      </div>

      <p style={styles.vezJogador}>Vez do Jogador {jogadorAtual}</p>

      <p style={{ ...styles.mensagem, color: corMensagem }}>{mensagem}</p>

      <div style={styles.botoesContainer}>
        <button style={styles.actionBtn} onClick={resetarJogo}>
          Próximo Jogo
        </button>

        <button style={styles.actionBtn} onClick={zerarPlacar}>
          Zerar Placar
        </button>
      </div>
    </div>
  );
}


const styles = {
  container: {
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    minHeight: "100vh",
    background: "linear-gradient(135deg, #4B2070 0%, #4B2070",
    color: "white",
    fontFamily: "Arial, sans-serif",
  },
  header: {
    width: "100%",
    paddingVertical: 15,
    paddingHorizontal: 20,
    alignItems: "center",
    justifyContent: "center",
    position: "relative",
    elevation: 4,
  },
  titulo: {
    fontSize: 26,
    fontWeight: "bold",
    color: "white",
    letterSpacing: 1,
  },
  voltarBtn: {
    position: "absolute",
    left: 15,
    top: 90,
    marginbottom: 20,
    transform: [{ translateY: -12 }],
    backgroundColor: "#64DDDB",
    paddingVertical: 5,
    paddingHorizontal: 15,
    borderRadius: 20,
    
  },
  voltarBtnText: {
    color: "white",
    fontWeight: "bold",
    fontSize: 14,
    
  },
  placarContainer: {
    
    marginTop: "40px",
    marginBottom: "30px",
    textAlign: "center",
  },
  placarTitulo: {
    
    fontSize: "20px",
    marginBottom: "15px",
    fontWeight: "normal",
  },
  placares: {
    display: "flex",
    alignItems: "center",
    gap: "20px",
    justifyContent: "center",
  },
  placarItem: {
    display: "flex",
    alignItems: "center",
  },
  placarNumero: {
    display: "inline-block",
    minWidth: "40px",
    height: "40px",
    borderRadius: "20px",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    color: "white",
    fontWeight: "bold",
    fontSize: "18px",
  },
  separador: {
    fontSize: "24px",
    fontWeight: "bold",
    color: "white",
  },
  tabuleiroContainer: {
    marginBottom: "10px",
  },
  linha: {
    display: "flex",
  },
  botao: {
    width: "50px",
    height: "50px",
    backgroundColor: "rgba(255, 255, 255, 0.2)",
    border: "2px solid white",
    cursor: "pointer",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    margin: "1px",
  },
  texto: {
    fontSize: "32px",
    fontWeight: "bold",
  },
  vezJogador: {
    fontSize: "16px",
    marginBottom: "5px",
    fontWeight: "bold",
  },
  mensagem: {
    fontSize: "20px",
    marginBottom: "10px",
    fontWeight: "bold",
    minHeight: "24px",
  },
  botoesContainer: {
    display: "flex",
    gap: "15px",
  },
  actionBtn: {
    backgroundColor: "#77C1DA",
    color: "white",
    border: "none",
    padding: "5px 20px",
    borderRadius: "24px",
    fontSize: "16px",
    cursor: "pointer",
    fontWeight: "bold",
  },
};

// import React, { useState } from "react";
// import { View, StyleSheet, Text, TouchableOpacity } from "react-native";

// export default function App() {
//   const [tabuleiro, setTabuleiro] = useState(Array(9).fill(null));
//   const [jogadorAtual, setJogadorAtual] = useState("X");
//   const [mensagem, setMensagem] = useState("");
//   const [corMensagem, setCorMensagem] = useState("black");

//   const vermelho = "#0000FF";
//   const verde = "#94E9D4";

//   const verificarVencedor = (tabuleiroAtual: (string | null)[]) => {
//     const combinacoesVitoriais = [
//       [0, 1, 2],
//       [3, 4, 5],
//       [6, 7, 8],
//       [0, 3, 6],
//       [1, 4, 7],
//       [2, 5, 8],
//       [0, 4, 8],
//       [2, 4, 6],
//     ];

//     for (let i = 0; i < combinacoesVitoriais.length; i++) {
//       const [a, b, c] = combinacoesVitoriais[i];
//       if (
//         tabuleiroAtual[a] &&
//         tabuleiroAtual[a] === tabuleiroAtual[b] &&
//         tabuleiroAtual[a] === tabuleiroAtual[c]
//       ) {
//         return tabuleiroAtual[a];
//       }
//     }
//     return null;
//   };

//   const TrocarBotao = (index: number) => {
//     if (tabuleiro[index] !== null || mensagem) return;

//     const novoTabuleiro = [...tabuleiro];
//     novoTabuleiro[index] = jogadorAtual;
//     setTabuleiro(novoTabuleiro);

//     const vencedor = verificarVencedor(novoTabuleiro);
//     if (vencedor) {
//       setMensagem(`Jogador ${vencedor} venceu!`);
//       setCorMensagem(vencedor === "X" ? azul : verde);
//       return;
//     }

//     if (novoTabuleiro.every((celula) => celula !== null)) {
//       setMensagem("Empate!");
//       setCorMensagem("black");
//       return;
//     }

//     setJogadorAtual(jogadorAtual === "X" ? "O" : "X");
//   };

//   const resetarJogo = () => {
//     setTabuleiro(Array(9).fill(null));
//     setJogadorAtual("X");
//     setMensagem("");
//     setCorMensagem("black");
//   };

//   return (
//     <View style={styles.container}>
//       <Text style={styles.titulo}>Jogo da Velha</Text>

//       {[0, 1, 2].map((linha) => (
//         <View key={linha} style={styles.linha}>
//           {[0, 1, 2].map((coluna) => {
//             const i = linha * 3 + coluna;
//             return (
//               <TouchableOpacity
//                 key={i}
//                 style={styles.botao}
//                 onPress={() => TrocarBotao(i)}
//               >
//                 <Text
//                   style={[
//                     styles.texto,
//                     { color: tabuleiro[i] === "X" ? azul : verde },
//                   ]}
//                 >
//                   {tabuleiro[i]}
//                 </Text>
//               </TouchableOpacity>
//             );
//           })}
//         </View>
//       ))}

//       <Text style={[styles.mensagem, { color: corMensagem }]}>{mensagem}</Text>

//       <TouchableOpacity style={styles.resetarBnt} onPress={resetarJogo}>
//         <Text style={styles.textoResetar}>Resetar Jogo</Text>
//       </TouchableOpacity>
//     </View>
//   );
// }

// const styles = StyleSheet.create({
//   container: {
//     flex: 1,
//     justifyContent: "center",
//     alignItems: "center",
//     backgroundColor: "#F5F5F5",
//   },
//   titulo: {
//     fontSize: 24,
//     fontWeight: "bold",
//     marginBottom: 20,
//   },
//   linha: {
//     flexDirection: "row",
//   },
//   botao: {
//     width: 100,
//     height: 100,
//     justifyContent: "center",
//     alignItems: "center",
//     borderWidth: 1,
//     borderColor: "#000",
//   },
//   texto: {
//     fontSize: 32,
//   },
//   mensagem: {
//     fontSize: 20,
//     marginTop: 20,
//   },
//   resetarBnt: {
//     marginTop: 20,
//     paddingVertical: 10,
//     paddingHorizontal: 20,
//     backgroundColor: "#FF6347",
//     borderRadius: 5,
//   },
//   textoResetar: {
//     color: "#FFF",
//     fontSize: 16,
//   },
// });

// // import { useState } from "react";
// // import { View, StyleSheet, Text, TouchableOpacity, } from 'react-native';

// // const [tabuleiro, setTabuleiro] = useState(Array(0).fill(null));
// // const [jogadorAtual, setJogadorAtual] = useState('X');
// // const [mensagem, setMensagem] = useState('');
// // const [corMensagem, setCorMensagem] = useState('black');

// // const azul = '#0000FF';
// // const verde = '#94E9D4';

// // const TrocarBotao = (index) => {
// //     if (tabuleiro[index] !-- null || mensagem) {
// //         return;
// //     }

// //     const novoTabuleiro = [...tabuleiro];
// //     novoTabuleiro[index] = jogadorAtual;
// //     setTabuleiro(novoTabuleiro);

// //     const vencedor = verificarVencedor(novoTabuleiro);
// //     if (vencedor) {
// //         setMensagem(`Jogador ${vencedor} venceu!`);
// //         setCorMensagem(vencedor === 'X' ? azul : verde);
// //         return;
// //     }
// //     if (novoTabuleiro.every((celula) => celula !== null)) {
// //         setMensagem('Empate!');
// //         setCorMensagem('black');
// //         return;
// //     }

// //     setJogadorAtual(jogadorAtual === 'X' ? 'O' : 'X');

// // };

// // const verificarVencedor = (tabuleiro) => {

// //      const combinacoesVitoriais = [
// //         [0, 1, 2],
// //         [3, 4, 5],
// //         [6, 7, 8],
// //         [0, 3, 6],
// //         [1, 4, 7],
// //         [2, 5, 8],
// //         [0, 4, 8],
// //         [2, 4, 6]
// //      ];

// //      for (let i = 0; i < combinacoesVitoria.length; i++) {
// //             const [a, b, c] = combinacoesVitoria[i];
// //             if (tabuleiro[a] && tabuleiro[a] === tabuleiro[b] && tabuleiro[a] === tabuleiro[c]) {
// //                 return tabuleiro[a];
// //             }
// //         }
// //         return null;
// // };

// // const resetarJogo = () => {
// //     setTabuleiro(Array(9).fill(null));
// //     setJogadorAtual('X');
// //     setMensagem('');
// //     setCorMensagem('black');
// // };

// // export default function App() {
// //     return(
// //         <View style={styles.container}>
// //             <Text style={styles.titulo}>Jogo da Velha</Text>

// //             {/* Linha 1 */}

// //             <View style={styles.linha}>
// //                 <TouchableOpacity style={styles.botao} onPress={() => TrocarBotao(0)}>
// //                     <Text style={[styles.texto, { color: tabuleiro === 'X' ? azul : verde}]} >{tabuleiro}</Text>
// //                 </TouchableOpacity>

// //                 <TouchableOpacity style={styles.botao} onPress={() => TrocarBotao(1)}>
// //                     <Text style={[styles.texto, { color: tabuleiro === 'X' ? azul : verde}]} >{tabuleiro}</Text>
// //                 </TouchableOpacity>

// //                 <TouchableOpacity style={styles.botao} onPress={() => TrocarBotao(2)}>
// //                     <Text style={[styles.texto, { color: tabuleiro === 'X' ? azul : verde}]} >{tabuleiro}</Text>
// //                 </TouchableOpacity>
// //         </View>

// //             {/* Linha 2 */}

// //             <View style={styles.linha}>
// //                 <TouchableOpacity style={styles.botao} onPress={() => TrocarBotao(3)}>
// //                     <Text style={[styles.texto, { color: tabuleiro === 'X' ? azul : verde}]} >{tabuleiro}</Text>
// //                 </TouchableOpacity>

// //                 <TouchableOpacity style={styles.botao} onPress={() => TrocarBotao(4)}>
// //                     <Text style={[styles.texto, { color: tabuleiro === 'X' ? azul : verde}]} >{tabuleiro}</Text>
// //                 </TouchableOpacity>

// //                 <TouchableOpacity style={styles.botao} onPress={() => TrocarBotao(5)}>
// //                     <Text style={[styles.texto, { color: tabuleiro === 'X' ? azul : verde}]} >{tabuleiro}</Text>
// //                 </TouchableOpacity>
// //             </View>

// //             {/* Linha 3 */}

// //             <View style={styles.linha}>
// //                 <TouchableOpacity style={styles.botao} onPress={() => TrocarBotao(6)}>
// //                     <Text style={[styles.texto, { color: tabuleiro === 'X' ? azul : verde}]} >{tabuleiro}</Text>
// //                 </TouchableOpacity>

// //                 <TouchableOpacity style={styles.botao} onPress={() => TrocarBotao(7)}>
// //                     <Text style={[styles.texto, { color: tabuleiro === 'X' ? azul : verde}]} >{tabuleiro}</Text>
// //                 </TouchableOpacity>

// //                 <TouchableOpacity style={styles.botao} onPress={() => TrocarBotao(8)}>
// //                     <Text style={[styles.texto, { color: tabuleiro === 'X' ? azul : verde}]} >{tabuleiro}</Text>
// //                 </TouchableOpacity>
// //             </View>

// //             {/* Mensagem */}
// //             <Text style={[styles.mensagem, { color: corMensagem }]}>{mensagem}</Text>

// //             {/* Botão Resetar */}
// //             <TouchableOpacity style={styles.resetarBnt} onPress={resetarJogo}>
// //                 <Text style={styles.textoResetar}>Resetar Jogo</Text>
// //             </TouchableOpacity>
// //         </View>
// //     );

// //     StyleSheet.create({
// //         container: {
// //             flex: 1,
// //             justifyContent: 'center',
// //             alignItems: 'center',
// //             backgroundColor: '#F5F5F5',
// //         },
// //         titulo: {
// //             fontSize: 24,
// //             fontWeight: 'bold',
// //             marginBottom: 20,
// //         },
// //         linha: {
// //             flexDirection: 'row',
// //         },
// //         botao: {
// //             width: 100,
// //             height: 100,
// //             justifyContent: 'center',
// //             alignItems: 'center',
// //             borderWidth: 1,
// //             borderColor: '#000',
// //         },
// //         texto: {
// //             fontSize: 32,
// //         },
// //         mensagem: {
// //             fontSize: 20,
// //             marginTop: 20,
// //         },
// //         resetarBnt: {
// //             marginTop: 20,
// //             paddingVertical: 10,
// //             paddingHorizontal: 20,
// //             backgroundColor: '#FF6347',
// //             borderRadius: 5,
// //         },
// //         textoResetar: {
// //             color: '#FFF',
// //             fontSize: 16,
// //         }
// //     });
// // }

