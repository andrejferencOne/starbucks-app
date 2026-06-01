 import { NavigationContainer } from '@react-navigation/native';
  import { createNativeStackNavigator } from '@react-navigation/native-stack';
  import SplashScreen from './src/screens/SplashScreen';
  import HomeScreen from './src/screens/HomeScreen';
  import DetailScreen from './src/screens/DetailScreen';
  import CartScreen from './src/screens/CartScreen';
  import ProfileScreen from './src/screens/ProfileScreen';

  const Stack = createNativeStackNavigator();

  export default function App() {                                                                                                                                  
    return (
      <NavigationContainer>
        <Stack.Navigator screenOptions={{ headerShown: false }}>
          <Stack.Screen name="Splash" component={SplashScreen} />
          <Stack.Screen name="Home" component={HomeScreen} />
          <Stack.Screen name="Detail" component={DetailScreen} />
          <Stack.Screen name="Cart" component={CartScreen} />
          <Stack.Screen name="Profile" component={ProfileScreen} />
        </Stack.Navigator>
      </NavigationContainer>
    );
  }
