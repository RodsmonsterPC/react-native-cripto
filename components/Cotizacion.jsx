import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
const Cotizacion = ({ resultado }) => {
  return (
    <View style={styles.resultado}>
      <Text style={[styles.texto, styles.precio]}>
        <Text style={styles.span}>
          {Object.keys(resultado).length === 0 ? '$0' : resultado.PRICE}
        </Text>
      </Text>

      <Text style={styles.texto}>
        Precio más alto del día:{' '}
        <Text style={styles.span}>
          {Object.keys(resultado).length === 0 ? '$0' : resultado.HIGHDAY}
        </Text>
      </Text>

      <Text style={styles.texto}>
        Precio más bajo del día:{' '}
        <Text style={styles.span}>
          {Object.keys(resultado).length === 0 ? '$0' : resultado.LOWDAY}
        </Text>
      </Text>

      <Text style={styles.texto}>
        Variacion las últimas 24 horas:{' '}
        <Text style={styles.span}>
          {Object.keys(resultado).length === 0
            ? '$0'
            : `${resultado.CHANGEPCT24HOUR} %`} 
        </Text>
      </Text>

      <Text style={styles.texto}>
        Última actualización:{' '}
        <Text style={styles.span}>
          {Object.keys(resultado).length === 0 ? '$0' : resultado.LASTUPDATE}
        </Text>
      </Text>
    </View>
  );
};

const styles = StyleSheet.create({
  resultado: {
    backgroundColor: '#5e49e2',
    padding:20,
   
  },
  texto: {
    color:"#fff",
    fontFamily: "Lato-regular",
    fontSize:18,
    marginBottom:10
  },
  precio: {
    fontSize:38
  },
  span: {
    fontFamily: 'Lato-Black'
  },
});

export default Cotizacion;
