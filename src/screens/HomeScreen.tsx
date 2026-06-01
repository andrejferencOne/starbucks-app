import { View, Text, StyleSheet, ScrollView, TextInput, TouchableOpacity, Image } from 'react-native';
import { useState } from 'react';
import { Ionicons } from '@expo/vector-icons';
import { colors } from '../theme/colors';
import { products, categories } from '../data/products';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import BottomNav from '../components/BottomNav';

type Props = {
  navigation: NativeStackNavigationProp<any>;
};

const categoryImages: Record<string, any> = {
  all: require('../../assets/icons/logo.png'),
  drinks: require('../../assets/icons/cat-drinks.png'),
  food: require('../../assets/icons/cat-food.png'),
  cold: require('../../assets/icons/cat-cold.png'),
  iced: require('../../assets/icons/cat-cold.png'),
  hot: require('../../assets/icons/cat-drinks.png'),
  desserts: require('../../assets/icons/cat-food.png'),
};

export default function HomeScreen({ navigation }: Props) {
  const [activeCategory, setActiveCategory] = useState('all');
  const [search, setSearch] = useState('');

  const filtered = products.filter(p => {
    const matchCategory = activeCategory === 'all' || p.category === activeCategory;
    const matchSearch = p.name.toLowerCase().includes(search.toLowerCase());
    return matchCategory && matchSearch;
  });

  return (
    <View style={styles.container}>
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollContent}>

        {/* Header */}
        <View style={styles.header}>
          <Image
            source={require('../../assets/icons/logo.png')}
            style={styles.logo}
            resizeMode="contain"
          />
          <View style={styles.headerRight}>
            <View style={styles.bellBtn}>
              <Image
                source={require('../../assets/icons/search.png')}
                style={[styles.bellIcon, { tintColor: '#FFD700' }]}
                resizeMode="contain"
              />
            </View>
          </View>
        </View>

        {/* Banner */}
        <View style={styles.banner}>
          <Text style={styles.bannerTitle}>Keep glowing</Text>
          <Text style={styles.bannerText}>Our Pink Drink is bright, fruity and positively blushing.</Text>
        </View>

        {/* Search */}
        <View style={styles.searchContainer}>
          <TextInput
            style={styles.searchInput}
            placeholder='Search here "StarBucks coffee"'
            placeholderTextColor={colors.textMuted}
            value={search}
            onChangeText={setSearch}
          />
          <Image
            source={require('../../assets/icons/search.png')}
            style={styles.searchIcon}
            resizeMode="contain"
          />
        </View>

        {/* Kategórie s obrázkami */}
        <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.categories} contentContainerStyle={styles.categoriesContent}>
          {categories.map(cat => (
            <TouchableOpacity
              key={cat.id}
              style={styles.categoryItem}
              onPress={() => setActiveCategory(cat.id)}
            >
              <Image
                source={categoryImages[cat.id]}
                style={[styles.categoryImage, activeCategory === cat.id && styles.categoryImageActive]}
                resizeMode="contain"
              />
              <Text style={[styles.categoryText, activeCategory === cat.id && styles.categoryTextActive]}>
                {cat.name}
              </Text>
            </TouchableOpacity>
          ))}
        </ScrollView>

        {/* Header produktov */}
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>STARBUCKS</Text>
          <TouchableOpacity style={styles.filterBtn}>
            <Text style={styles.filterIcon}>☰</Text>
          </TouchableOpacity>
        </View>

        {/* Produkty */}
        <View style={styles.productsGrid}>
          {filtered.map(product => (
            <TouchableOpacity
              key={product.id}
              style={styles.card}
              onPress={() => navigation.navigate('Detail', { product })}
            >
              <Image source={{ uri: product.image }} style={styles.cardImage} />
              <View style={styles.cardBody}>
                <Text style={styles.cardName}>{product.name}</Text>
                <Text style={styles.cardDesc} numberOfLines={1}>{product.description}</Text>
                <Text style={styles.cardCalories}>{product.calories} calories</Text>
                <View style={styles.cardRatingRow}>
                  <Image
                    source={require('../../assets/icons/logo.png')}
                    style={styles.starIcon}
                    resizeMode="contain"
                  />
                  <Text style={styles.cardRatingText}>{product.rating}</Text>
                  <View style={styles.reviewBadge}>
                    <Text style={styles.reviewBadgeText}>{(product.reviews / 1000).toFixed(1)} k</Text>
                  </View>
                  <Text style={styles.reviewsLabel}>Reviews</Text>
                </View>
                <Text style={styles.cardPrice}>{product.price.toFixed(2)} €</Text>
                <TouchableOpacity
                  style={styles.addButton}
                  onPress={() => navigation.navigate('Detail', { product })}
                >
                  <Ionicons name="bag-add-outline" size={20} color="#FFFFFF" />
                </TouchableOpacity>
              </View>
            </TouchableOpacity>
          ))}
        </View>

      </ScrollView>

      <BottomNav
        active="Home"
        onNavigate={(screen) => navigation.navigate(screen)}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  scrollContent: {
    paddingTop: 56,
    paddingBottom: 120,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    marginBottom: 16,
  },
  logo: {
    width: 40,
    height: 40,
  },
  headerRight: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  bellBtn: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#FFD700',
    alignItems: 'center',
    justifyContent: 'center',
  },
  bellIcon: {
    width: 20,
    height: 20,
    tintColor: '#000',
  },
  banner: {
    paddingHorizontal: 20,
    marginBottom: 16,
  },
  bannerTitle: {
    color: colors.white,
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 4,
  },
  bannerText: {
    color: colors.textMuted,
    fontSize: 13,
    lineHeight: 18,
  },
  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#4b4b4b',
    marginHorizontal: 20,
    borderRadius: 12,
    paddingHorizontal: 14,
    paddingVertical: 4,
    marginBottom: 20,
  },
  searchInput: {
    flex: 1,
    color: colors.white,
    paddingVertical: 12,
    fontSize: 14,
  },
  searchIcon: {
    width: 20,
    height: 20,
    tintColor: colors.textMuted,
  },
  categories: {
    marginBottom: 20,
  },
  categoriesContent: {
    paddingHorizontal: 20,
    gap: 16,
  },
  categoryItem: {
    alignItems: 'center',
    gap: 4,
  },
  categoryImage: {
    width: 40,
    height: 40,
    opacity: 0.5,
  },
  categoryImageActive: {
    opacity: 1,
  },
  categoryText: {
    color: colors.textMuted,
    fontSize: 9,
    fontWeight: '600',
    textAlign: 'center',
  },
  categoryTextActive: {
    color: colors.greenButton,
    fontWeight: 'bold',
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    marginBottom: 16,
  },
  sectionTitle: {
    color: colors.white,
    fontSize: 16,
    fontWeight: 'bold',
    letterSpacing: 2,
  },
  filterBtn: {
    backgroundColor: '#333',
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 6,
  },
  filterIcon: {
    color: colors.white,
    fontSize: 16,
  },
  productsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    paddingHorizontal: 16,
    gap: 14,
  },
  card: {
    backgroundColor: 'rgba(75,75,75,0.5)',
    borderRadius: 16,
    width: '47%',
    overflow: 'hidden',
  },
  cardImage: {
    width: '100%',
    height: 120,
  },
  cardBody: {
    padding: 8,
  },
  cardName: {
    color: colors.white,
    fontSize: 14,
    fontWeight: '600',
    marginBottom: 2,
  },
  cardDesc: {
    color: colors.textMuted,
    fontSize: 11,
    marginBottom: 2,
  },
  cardCalories: {
    color: colors.textMuted,
    fontSize: 10,
    opacity: 0.7,
    marginBottom: 6,
  },
  cardRatingRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    marginBottom: 6,
  },
  starIcon: {
    width: 16,
    height: 16,
  },
  cardRatingText: {
    color: colors.white,
    fontSize: 8,
    fontWeight: '600',
  },
  reviewBadge: {
    backgroundColor: '#FFC300',
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 14,
  },
  reviewBadgeText: {
    color: colors.white,
    fontSize: 8,
    fontWeight: '600',
  },
  reviewsLabel: {
    color: colors.white,
    fontSize: 8,
    fontWeight: '600',
  },
  cardPrice: {
    color: colors.white,
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 8,
  },
  addButton: {
    backgroundColor: colors.greenButton,
    borderRadius: 8,
    paddingVertical: 8,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
