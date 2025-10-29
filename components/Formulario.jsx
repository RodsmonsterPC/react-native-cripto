import React, { useEffect, useState } from 'react';
import {
  StyleSheet,
  View,
  Text,
  TouchableHighlight,
  Alert,
} from 'react-native';
import { Picker } from '@react-native-picker/picker';

const Formulario = ({moneda, criptomoneda, setCriptomoneda, setMoneda, setConsultarApi}) => {



  const [criptomonedas, setCriptomonedas] = useState([]);

  useEffect(() => {
    const consultarApi = async () => {
      const url =
        'https://min-api.cryptocompare.com/data/top/mktcapfull?limit=10&tsym=USD';

      try {
        const data = await fetch(url);
        const result = await data.json();

        setCriptomonedas(result.Data);

        if (result.Data.length > 0) {
          setCriptomoneda(result.Data[0].CoinInfo.Name);
        }
      } catch (error) {
        console.error('Error al consultar la Api', error);
      }
    };

    consultarApi();
  }, []);

  const obtenerMoneda = moneda => {
    setMoneda(moneda);
  };

  const obtenerCriptoMoneda = cripto => {
    setCriptomoneda(cripto);
  };

  const cotizarPrecio = () => {
    if (moneda.trim() === '' || criptomoneda.trim() === '') {
      mostrarAlerta();
      return;
    }

    setConsultarApi(true)
  };

  const mostrarAlerta = () => {
    Alert.alert('Error...', 'Ambos campos son obligatorios', [{ text: 'Ok' }]);
  };

  return (
    <View>
      <Text style={styles.label}>Moneda</Text>

      <Picker
        selectedValue={moneda}
        onValueChange={moneda => obtenerMoneda(moneda)}
      >
        <Picker.Item label="- Seleccione -" value="" />
        <Picker.Item label="Dolar de Estados Unidos" value="USD" />
        <Picker.Item label="Peso Mexicano" value="MXN" />
        <Picker.Item label="Euro" value="EUR" />
        <Picker.Item label="Libra Esterlina" value="GBP" />
      </Picker>
      <Text style={styles.label}>Criptomoneda</Text>
      <Picker
        selectedValue={criptomoneda}
        onValueChange={cripto => obtenerCriptoMoneda(cripto)}
      >
        {criptomonedas.map(cripto => (
          <Picker.Item
            key={cripto.CoinInfo.id}
            label={cripto.CoinInfo.FullName}
            value={cripto.CoinInfo.Name}
          />
        ))}
      </Picker>

      <TouchableHighlight
        style={styles.btnCotizar}
        onPress={() => cotizarPrecio()}
      >
        <Text style={styles.textoCotizar}>Cotizar</Text>
      </TouchableHighlight>
    </View>
  );
};

const styles = StyleSheet.create({
  label: {
    fontFamily: 'Lato-Black',
    textTransform: 'uppercase',
    fontSize: 22,
    marginVertical: 20,
  },
  btnCotizar: {
    backgroundColor: '#5e49e2',
    padding: 10,
    marginTop: 20,
  },
  textoCotizar: {
    color: '#fff',
    fontSize: 18,
    fontFamily: 'Lato-Black',
    textTransform: 'uppercase',
    textAlign: 'center',
  },
});

export default Formulario;
