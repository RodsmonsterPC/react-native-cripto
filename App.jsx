import {
  StatusBar,
  StyleSheet,
  useColorScheme,
  View,
  Image,
  ScrollView,
   ActivityIndicator
} from 'react-native';
import { useEffect, useState } from 'react';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import Header from './components/Header';
import Formulario from './components/Formulario';
import Cotizacion from './components/Cotizacion';

function App() {
  const isDarkMode = useColorScheme() === 'dark';

  return (
    <SafeAreaProvider>
      <StatusBar barStyle={isDarkMode ? 'light-content' : 'dark-content'} />
      <AppContent />
    </SafeAreaProvider>
  );
}

function AppContent() {
  const [moneda, setMoneda] = useState('');
  const [criptomoneda, setCriptomoneda] = useState('');
  const [consultarApi, setConsultarApi] = useState(false);
  const [resultado, setResulado] = useState({});
  const [cargando, setCargando] = useState(false)

  useEffect(() => {
    const cotizarCriptomoneda = async () => {
      if (consultarApi) {
        try {
          const url = `https://min-api.cryptocompare.com/data/pricemultifull?fsyms=${criptomoneda},ETH&tsyms=${moneda}`;

          const data = await fetch(url);
          const result = await data.json();

          setCargando(true)

          setTimeout(() => {

          setResulado(result.DISPLAY[criptomoneda][moneda]);

          setConsultarApi(false);

          setCargando(false)
          }, 3000)


        } catch (error) {
          console.error('Error al consutlar el Api', error);
        }
      }
    };

    cotizarCriptomoneda();
  }, [consultarApi]);


  const componente = cargando ? <ActivityIndicator size={"large"} color={"#5e49e2"} /> : <Cotizacion resultado={resultado} />

  return (
    <>

 <ScrollView>
      <Header />

      <Image
        style={styles.imagen}
        source={require('./assets/img/cryptomonedas.png')}
      />

      <View style={styles.contenido}>
        <Formulario
          moneda={moneda}
          criptomoneda={criptomoneda}
          setMoneda={setMoneda}
          setCriptomoneda={setCriptomoneda}
          setConsultarApi={setConsultarApi}
        />

      </View>

      <View style={{marginTop:40}}>
      {componente}

      </View>
      </ScrollView>
    </>
  );
}

const styles = StyleSheet.create({
  imagen: {
    width: '100%',
    height: 150,
    marginHorizontal: '2.5%',
  },
  contenido: {
    marginHorizontal: '2.5%',
  },
});

export default App;
