import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View, TextInput, Image } from 'react-native';
import { useState } from 'react';

import ResultCard from './src/componentes/ResultCard';
import AppButton from './src/componentes/AppButton';

export default function App() {

  const [gaso, setGa] = useState('');
  const [eta, setEta] = useState('');
  const [resultado, setResultado] = useState('');
  const [por, setPor] = useState(0);

  function calcularVantagem() {

    const vantagem = Number(eta) / Number(gaso);

    const porcentagem = vantagem * 100;

    setPor(porcentagem);

    if (vantagem < 0.7) {
      setResultado('Etanol');
    } else {
      setResultado('Gasolina');
    }

  }

  return (

    <View style={styles.container}>

      <Text style={styles.titulo}>
        Álcool ou Gasolina
      </Text>

      <Image
        source={{
          uri: 'https://tse3.mm.bing.net/th/id/OIP.q2scJ5nT7zihvuK1beNn-AHaE8?r=0&rs=1&pid=ImgDetMain&o=7&rm=3'
        }}
        style={styles.imagem}
      />

      <TextInput
        style={styles.input}
        placeholder='Preço do Etanol (R$)'
        placeholderTextColor='#ccc'
        keyboardType='numeric'
        value={eta}
        onChangeText={setEta}
      />

      <TextInput
        style={styles.input}
        placeholder='Preço da Gasolina (R$)'
        placeholderTextColor='#ccc'
        keyboardType='numeric'
        value={gaso}
        onChangeText={setGa}
      />

      <AppButton
        texto='VERIFICAR VANTAGEM'
        onPress={calcularVantagem}
      />

      {
        resultado !== ''
        &&
        <ResultCard
          resultado={resultado}
          por={por.toFixed(1)}
        />
      }

      <StatusBar style="auto" />

    </View>

  );
}

const styles = StyleSheet.create({

  container: {
    flex: 1,
    backgroundColor: 'rgb(255, 255, 255)',
    alignItems: 'center',
    justifyContent: 'center',
  },

  titulo: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#ffcc00',
    marginBottom: 20,
  },

  imagem: {
    width: 250,
    height: 120,
    marginBottom: 20,
  },

  input: {
    width: '90%',
    height: 45,
    borderWidth: 1,
    borderColor: '#ffcc00',
    paddingLeft: 10,
    marginBottom: 15,
    fontSize: 16,
  },

});
