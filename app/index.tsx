import { LinearGradient } from 'expo-linear-gradient';
import { useEffect, useState } from 'react';
import {
  ScrollView,
  StatusBar,
  Text,
  TextInput,
  useColorScheme,
  View
} from 'react-native';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';
import { useTheme } from '../themes/Theme';

function Index() {
  const { colors } = useTheme();
  const [weight, setWeight] = useState('');
  const [height, setHeight] = useState('');
  const [bmi, setBmi] = useState('');
  const [healthStatus, setHealthStatus] = useState('');
  const [isShowingResult, setIsShowingResult] = useState(false);
  const [resultGradient, setResultGradient] = useState<[string, string]>(['', '']);

  const handleWeightChange = (text: string) => {
    const filteredText = text.replace(/[^0-9.]/g, '');
    setWeight(filteredText);
  };
  const handleHeightChange = (text: string) => {
    const filteredText = text.replace(/[^0-9.]/g, '');
    setHeight(filteredText);
  };
  useEffect(() => {
    const heightInMeters = Number(height) / 100;
    const bmiCalc = Number(weight) / heightInMeters ** 2;
    const bmiOneDecimal = bmiCalc.toFixed(1);

    if (Number(bmiOneDecimal) > 25) {
      setHealthStatus('Over-weight');
      setResultGradient(colors.gradients.danger);
    } else if (Number(bmiOneDecimal) < 18) {
      setHealthStatus('Under-weight');
      setResultGradient(colors.gradients.warning);
    } else {
      setHealthStatus('Healthy');
      setResultGradient(colors.gradients.success);
    }

    if (bmiOneDecimal === 'Infinity' || bmiOneDecimal === 'NaN') {
      setIsShowingResult(false);
      return;
    }
    setIsShowingResult(true);
    setBmi(`${bmiOneDecimal}`);
  }, [weight, height]);

  return (
    <SafeAreaProvider style={{flex: 1,
      backgroundColor: colors.background}}>
      <StatusBar
        barStyle={colors.statusBarContentColor}
        backgroundColor={colors.statusBarColor}
      />
      <LinearGradient
        colors={colors.gradients.background}
        style={{ flex: 1, flexDirection: 'column' }}
      >
        <SafeAreaView style={{flex: 1,
      margin: 20}}>
          <ScrollView>
            <LinearGradient
              colors={colors.gradients.primary}
              style={{
                width: '100%',
                height: 200,
                borderRadius: 20,
              }}
            >
              <View
                style={{
                  flex: 1,
                  padding: 30,
                  justifyContent: 'space-evenly',
                }}
              >
                <Text
                  style={{ color: 'white', fontSize: 28, fontWeight: '800' }}
                >
                  Weight
                </Text>
                <View
                  style={{
                    flexDirection: 'row',
                    width: '100%',
                  }}
                >
                  <TextInput
                    value={weight}
                    onChangeText={handleWeightChange}
                    placeholder={'Enter weight'}
                    placeholderTextColor={'white'}
                    keyboardType={'numeric'}
                    style={{
                      width: 120,
                      borderBottomColor: '#ffffff',
                      borderBottomWidth: 1,
                      color: 'white',
                      fontSize: 18,
                    }}
                  />
                  <Text
                    style={{
                      color: 'white',
                      fontSize: 24,
                      fontWeight: '800',
                    }}
                  >
                    KG
                  </Text>
                </View>
              </View>
            </LinearGradient>

            <LinearGradient
              colors={colors.gradients.primary}
              style={{
                width: '100%',
                height: 200,
                borderRadius: 20,
                marginTop: 20,
              }}
            >
              <View
                style={{
                  flex: 1,
                  padding: 30,
                  justifyContent: 'space-evenly',
                }}
              >
                <Text
                  style={{ color: 'white', fontSize: 28, fontWeight: '800' }}
                >
                  Height
                </Text>
                <View
                  style={{
                    flexDirection: 'row',
                    width: '100%',
                  }}
                >
                  <TextInput
                    value={height}
                    onChangeText={handleHeightChange}
                    placeholder={'Enter height'}
                    placeholderTextColor={'white'}
                    keyboardType={'numeric'}
                    style={{
                      width: 120,
                      borderBottomColor: '#ffffff',
                      borderBottomWidth: 1,
                      color: 'white',
                      fontSize: 18,
                    }}
                  />
                  <Text
                    style={{
                      color: 'white',
                      fontSize: 24,
                      fontWeight: '800',
                    }}
                  >
                    CM
                  </Text>
                </View>
              </View>
            </LinearGradient>

            {isShowingResult ? (
              <LinearGradient
                colors={resultGradient}
                style={{
                  width: '100%',
                  height: 200,
                  borderRadius: 20,
                  marginTop: 20,
                }}
              >
                <View
                  style={{
                    flex: 1,
                    justifyContent: 'center',
                    alignItems: 'center',
                  }}
                >
                  <Text
                    style={{
                      color: 'white',
                      fontSize: 44,
                      fontWeight: '800',
                    }}
                  >
                    {bmi}
                  </Text>
                  <Text
                    style={{
                      color: 'white',
                      fontSize: 44,
                      fontWeight: '800',
                    }}
                  >
                    {healthStatus}
                  </Text>
                </View>
              </LinearGradient>
            ) : null}
          </ScrollView>
        </SafeAreaView>
      </LinearGradient>
    </SafeAreaProvider>
  );
}

export default Index;
