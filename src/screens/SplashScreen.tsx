import { View, Text, StyleSheet, TouchableOpacity, Image } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';

type Props = {
  navigation: NativeStackNavigationProp<any>;
};

export default function SplashScreen({ navigation }: Props) {
  return (
    <LinearGradient
      colors={['#1a3a2a', '#2d1b4e', '#1a0a2e']}
      start={{ x: 0, y: 0 }}
      end={{ x: 1, y: 1 }}
      style={styles.container}
    >
      {/* Dekoratívne pozadie — rozmazané kávové obrázky */}
      <Image
        source={{ uri: 'https://images.unsplash.com/photo-1509042239860-f550ce710b93?w=400' }}
        style={styles.bgImageLeft}
        blurRadius={8}
      />
      <Image
        source={{ uri: 'https://images.unsplash.com/photo-1461023058943-07fcbe16d735?w=400' }}
        style={styles.bgImageRight}
        blurRadius={8}
      />

      {/* Header — Logo */}
      <View style={styles.header}>
        <Image
          source={require('../../assets/icons/logo.png')}
          style={styles.logo}
          resizeMode="contain"
        />
        <Text style={styles.brand}>STARBUCKS</Text>
      </View>

      {/* Text sekcia */}
      <View style={styles.textSection}>
        <Text style={styles.title}>Start Fresh with{'\n'}Starbucks</Text>
        <Text style={styles.subtitle}>
          Join today to earn your way to free coffee and treats
        </Text>
      </View>

      {/* CTA Button */}
      <View style={styles.buttonWrapper}>
        <TouchableOpacity
          style={styles.button}
          onPress={() => navigation.navigate('Home')}
          activeOpacity={0.85}
        >
          <LinearGradient
            colors={['#00a854', '#006341']}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 0 }}
            style={styles.buttonGradient}
          >
            <Text style={styles.buttonText}>Get Started</Text>
            <View style={styles.buttonArrow}>
              <Text style={styles.buttonArrowText}>→</Text>
            </View>
          </LinearGradient>
        </TouchableOpacity>
      </View>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingTop: 80,
    paddingBottom: 60,
  },
  bgImageLeft: {
    position: 'absolute',
    width: 160,
    height: 160,
    left: -40,
    top: '30%',
    opacity: 0.2,
    borderRadius: 80,
  },
  bgImageRight: {
    position: 'absolute',
    width: 140,
    height: 140,
    right: -30,
    top: '40%',
    opacity: 0.2,
    borderRadius: 70,
  },
  header: {
    alignItems: 'center',
  },
  logo: {
    width: 130,
    height: 130,
    marginBottom: 16,
  },
  brand: {
    color: '#FFFFFF',
    fontSize: 22,
    fontWeight: 'bold',
    letterSpacing: 6,
  },
  textSection: {
    paddingHorizontal: 32,
    alignItems: 'center',
  },
  title: {
    color: '#FFFFFF',
    fontSize: 28,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 12,
    lineHeight: 36,
  },
  subtitle: {
    color: 'rgba(255,255,255,0.6)',
    fontSize: 14,
    textAlign: 'center',
    lineHeight: 22,
  },
  buttonWrapper: {
    paddingHorizontal: 32,
    width: '100%',
  },
  button: {
    borderRadius: 30,
    overflow: 'hidden',
    shadowColor: '#00a854',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.4,
    shadowRadius: 16,
    elevation: 8,
  },
  buttonGradient: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 18,
    paddingHorizontal: 32,
    gap: 12,
  },
  buttonText: {
    color: '#FFFFFF',
    fontSize: 17,
    fontWeight: 'bold',
    letterSpacing: 0.5,
  },
  buttonArrow: {
    backgroundColor: 'rgba(255,255,255,0.25)',
    width: 32,
    height: 32,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
  },
  buttonArrowText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: 'bold',
  },
});
