import React from 'react';
import { TouchableOpacity, Text, StyleSheet } from 'react-native';

export default function AppButton({ texto, onPress }) {

  return (

    <TouchableOpacity
      style={styles.botao}
      onPress={onPress}
    >

      <Text style={styles.texto}>
        {texto}
      </Text>

    </TouchableOpacity>

  );

}

const styles = StyleSheet.create({

  botao: {
    backgroundColor: '#ffcc00',
    width: '90%',
    height: 45,
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 10,
  },

  texto: {
    color: '#ffffff',
    fontSize: 16,
    fontWeight: 'bold',
  },

});