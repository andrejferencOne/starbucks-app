 import { View, Text, StyleSheet, FlatList, TouchableOpacity, Image } from 'react-native';
  import { useState, useEffect } from 'react';
  import { colors } from '../theme/colors';
  import { cartStore } from '../data/cartStore';
  import { NativeStackNavigationProp } from '@react-navigation/native-stack';
  import BottomNav from '../components/BottomNav';

  type Props = {
    navigation: NativeStackNavigationProp<any>;
  };
  
  export default function CartScreen({ navigation }: Props) {
    const [items, setItems] = useState(cartStore.getItems());

    useEffect(() => {
      const unsubscribe = cartStore.subscribe(() => {
        setItems([...cartStore.getItems()]);
      });
      return unsubscribe;
    }, []);
  
    const total = cartStore.getTotal();
  
    if (items.length === 0) {
      return (
        <View style={styles.emptyContainer}>
          <Text style={styles.emptyIcon}>🛒</Text>
          <Text style={styles.emptyText}>Košík je prázdny</Text>
          <TouchableOpacity style={styles.shopBtn} onPress={() => navigation.navigate('Home')}>
            <Text style={styles.shopBtnText}>Prejsť na produkty</Text>
          </TouchableOpacity>
          <BottomNav active="Cart" onNavigate={(screen) => navigation.navigate(screen)} />
        </View>
      );
    }
  
    return (
      <View style={styles.container}>
        <Text style={styles.title}>Môj košík</Text>

        <FlatList
          data={items}
          keyExtractor={item => item.product.id}
          renderItem={({ item }) => (
            <View style={styles.card}>
              <Image source={{ uri: item.product.image }} style={styles.image} />
              <View style={styles.info}>
                <Text style={styles.name}>{item.product.name}</Text>
                <Text style={styles.price}>{item.product.price.toFixed(2)} €</Text>
                <Text style={styles.quantity}>Množstvo: {item.quantity}</Text>
              </View>
              <TouchableOpacity
                style={styles.removeBtn}
                onPress={() => cartStore.removeItem(item.product.id)}
              >
                <Text style={styles.removeText}>✕</Text>
              </TouchableOpacity>
            </View>
          )}
          contentContainerStyle={{ paddingBottom: 140 }}
        />

        <View style={styles.footer}>
          <Text style={styles.total}>Celkom: {total.toFixed(2)} €</Text>
          <TouchableOpacity style={styles.checkoutBtn}>
            <Text style={styles.checkoutText}>Objednať</Text>
          </TouchableOpacity>
        </View>

        <BottomNav active="Cart" onNavigate={(screen) => navigation.navigate(screen)} />
      </View>
    );
  }
  
  const styles = StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: colors.background,
      paddingTop: 56,
    },
    emptyContainer: {
      flex: 1,
      backgroundColor: colors.background,
      alignItems: 'center',
      justifyContent: 'center',
    },
    title: {
      color: colors.white,
      fontSize: 24,
      fontWeight: 'bold',                                                                                                                                          
      paddingHorizontal: 20,
      marginBottom: 16,
    },
    card: {
      flexDirection: 'row',
      backgroundColor: colors.backgroundDark,
      marginHorizontal: 20,
      marginBottom: 12,
      borderRadius: 16,
      padding: 12,
      alignItems: 'center',
    },
    image: {
      width: 70,
      height: 70,
      borderRadius: 12,
      marginRight: 12,
    },
    info: {
      flex: 1,
    },
    name: {
      color: colors.white,
      fontSize: 15,
      fontWeight: 'bold',
      marginBottom: 4,
    },
    price: {
      color: colors.greenButton,
      fontSize: 15,
      fontWeight: 'bold',
      marginBottom: 4,
    },
    quantity: {
      color: colors.textMuted,
      fontSize: 13,
    },
    removeBtn: {
      padding: 8,
    },
    removeText: {
      color: colors.textMuted,
      fontSize: 18,
    },
    footer: {
      position: 'absolute',
      bottom: 80,
      left: 0,
      right: 0,
      backgroundColor: colors.backgroundDark,
      padding: 24,
      borderTopLeftRadius: 24,
      borderTopRightRadius: 24,                                                                                                                                    
    },
    total: {
      color: colors.white,
      fontSize: 20,
      fontWeight: 'bold',
      marginBottom: 16,
      textAlign: 'center',
    },
    checkoutBtn: {
      backgroundColor: colors.greenButton,
      borderRadius: 30,
      paddingVertical: 16,
      alignItems: 'center',
    },
    checkoutText: {
      color: colors.white,
      fontSize: 16,
      fontWeight: 'bold',
    },
    emptyIcon: {
      fontSize: 64,
      marginBottom: 16,
    },
    emptyText: {
      color: colors.textMuted,
      fontSize: 18,
      marginBottom: 32,
    },
    shopBtn: {
      backgroundColor: colors.greenButton,                                                                                                                         
      borderRadius: 30,
      paddingVertical: 14,
      paddingHorizontal: 32,
      marginBottom: 32,
    },
    shopBtnText: {
      color: colors.white,
      fontSize: 15,
      fontWeight: 'bold',
    },
  });
