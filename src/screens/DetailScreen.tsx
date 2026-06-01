   import { cartStore } from '../data/cartStore';
 import { View, Text, StyleSheet, Image, TouchableOpacity, ScrollView } from 'react-native';
  import { colors } from '../theme/colors';
  import { NativeStackNavigationProp } from '@react-navigation/native-stack';
  import { RouteProp } from '@react-navigation/native';
  import { Product } from '../data/products';

  type Props = {
    navigation: NativeStackNavigationProp<any>;                                                                                                                    
    route: RouteProp<{ Detail: { product: Product } }, 'Detail'>;
  };

  export default function DetailScreen({ navigation, route }: Props) {
    const { product } = route.params;                                                                                                                              
  
    return (
      <View style={styles.container}>
        <ScrollView showsVerticalScrollIndicator={false}>
          <TouchableOpacity style={styles.backBtn} onPress={() => navigation.goBack()}>
            <Text style={styles.backText}>← Back</Text>
          </TouchableOpacity>

          <Image source={{ uri: product.image }} style={styles.image} />                                                                                           
  
          <View style={styles.content}>
            <Text style={styles.name}>{product.name}</Text>
            <Text style={styles.description}>{product.description}</Text>
  
            <View style={styles.row}>
              <Text style={styles.calories}>🔥 {product.calories} calories</Text>
              <Text style={styles.rating}>⭐ {product.rating} ({product.reviews} reviews)</Text>
            </View>

            <Text style={styles.price}>{product.price.toFixed(2)} €</Text>

             <TouchableOpacity style={styles.button} onPress={() => {
    cartStore.addItem(product);
    navigation.navigate('Cart');
  }}>

              <Text style={styles.buttonText}>🛒 Add to Cart</Text>                                                                                                
            </TouchableOpacity>
          </View>
        </ScrollView>
      </View>
    );
  }
  
  const styles = StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: colors.background,
    },
    backBtn: {
      paddingTop: 56,
      paddingHorizontal: 20,
      paddingBottom: 16,
    },
    backText: {
      color: colors.white,
      fontSize: 16,
    },
    image: {
      width: '100%',
      height: 280,
      resizeMode: 'cover',
    },
    content: {
      padding: 24,
    },
    name: {
      color: colors.white,
      fontSize: 26,
      fontWeight: 'bold',
      marginBottom: 8,
    },
    description: {
      color: colors.textMuted,                                                                                                                                     
      fontSize: 15,
      lineHeight: 22,
      marginBottom: 16,
    },
    row: {
      flexDirection: 'row',
      justifyContent: 'space-between',                                                                                                                             
      marginBottom: 16,
    },
    calories: {
      color: colors.textMuted,
      fontSize: 14,
    },
    rating: {
      color: colors.star,                                                                                                                                          
      fontSize: 14,
    },
    price: {
      color: colors.white,
      fontSize: 32,
      fontWeight: 'bold',
      marginBottom: 32,
    },
    button: {
      backgroundColor: colors.greenButton,
      borderRadius: 30,
      paddingVertical: 16,
      alignItems: 'center',
    },
    buttonText: {
      color: colors.white,
      fontSize: 16,
      fontWeight: 'bold',
    },
  });
