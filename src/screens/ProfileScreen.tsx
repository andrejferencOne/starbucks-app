 import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
  import { colors } from '../theme/colors';
  import { NativeStackNavigationProp } from '@react-navigation/native-stack';
  import BottomNav from '../components/BottomNav';

  type Props = {
    navigation: NativeStackNavigationProp<any>;
  };
  
  export default function ProfileScreen({ navigation }: Props) {
    return (
      <View style={styles.container}>
        <View style={styles.avatarContainer}>
          <View style={styles.avatar}>
            <Text style={styles.avatarText}>A</Text>
          </View>
          <Text style={styles.name}>Andrej Ferenc</Text>
          <Text style={styles.email}>andrej@example.com</Text>
        </View>

        <View style={styles.stats}>
          <View style={styles.statItem}>
            <Text style={styles.statNumber}>12</Text>
            <Text style={styles.statLabel}>Objednávky</Text>                                                                                                       
          </View>
          <View style={styles.statDivider} />
          <View style={styles.statItem}>
            <Text style={styles.statNumber}>340</Text>
            <Text style={styles.statLabel}>Body</Text>
          </View>
          <View style={styles.statDivider} />
          <View style={styles.statItem}>
            <Text style={styles.statNumber}>⭐ 4.8</Text>
            <Text style={styles.statLabel}>Hodnotenie</Text>
          </View>
        </View>
  
        <View style={styles.menu}>
          {[
            { icon: '🛍️ ', label: 'Moje objednávky' },
            { icon: '❤️ ', label: 'Obľúbené' },
            { icon: '📍', label: 'Adresy' },
            { icon: '💳', label: 'Platobné metódy' },
            { icon: '⚙️ ', label: 'Nastavenia' },
          ].map((item, index) => (
            <TouchableOpacity key={index} style={styles.menuItem}>
              <Text style={styles.menuIcon}>{item.icon}</Text>
              <Text style={styles.menuLabel}>{item.label}</Text>
              <Text style={styles.menuArrow}>›</Text>
            </TouchableOpacity>
          ))}
        </View>
  
        <TouchableOpacity style={styles.logoutBtn}>
          <Text style={styles.logoutText}>Odhlásiť sa</Text>
        </TouchableOpacity>

        <BottomNav active="Profile" onNavigate={(screen) => navigation.navigate(screen)} />
      </View>
    );
  }

  const styles = StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: colors.background,
      paddingTop: 56,
    },
    avatarContainer: {
      alignItems: 'center',
      paddingVertical: 24,
    },
    avatar: {
      width: 80,
      height: 80,
      borderRadius: 40,
      backgroundColor: colors.greenButton,                                                                                                                         
      alignItems: 'center',
      justifyContent: 'center',
      marginBottom: 12,
    },
    avatarText: {
      color: colors.white,
      fontSize: 32,
      fontWeight: 'bold',
    },
    name: {
      color: colors.white,
      fontSize: 20,
      fontWeight: 'bold',
      marginBottom: 4,
    },
    email: {
      color: colors.textMuted,
      fontSize: 14,
    },
    stats: {
      flexDirection: 'row',
      backgroundColor: colors.backgroundDark,
      marginHorizontal: 20,
      borderRadius: 16,
      padding: 20,
      marginBottom: 24,
    },
    statItem: {
      flex: 1,
      alignItems: 'center',                                                                                                                                        
    },
    statNumber: {
      color: colors.white,
      fontSize: 18,
      fontWeight: 'bold',
      marginBottom: 4,
    },
    statLabel: {
      color: colors.textMuted,                                                                                                                                     
      fontSize: 12,
    },
    statDivider: {
      width: 1,
      backgroundColor: colors.background,
    },
    menu: {
      marginHorizontal: 20,
      backgroundColor: colors.backgroundDark,
      borderRadius: 16,
      marginBottom: 24,
    },
    menuItem: {
      flexDirection: 'row',
      alignItems: 'center',
      padding: 16,
      borderBottomWidth: 1,
      borderBottomColor: colors.background,
    },
    menuIcon: {
      fontSize: 20,
      marginRight: 12,
    },
    menuLabel: {
      flex: 1,
      color: colors.white,
      fontSize: 15,
    },
    menuArrow: {
      color: colors.textMuted,                                                                                                                                     
      fontSize: 20,
    },
    logoutBtn: {
      marginHorizontal: 20,
      backgroundColor: colors.backgroundDark,
      borderRadius: 30,
      paddingVertical: 16,
      alignItems: 'center',                                                                                                                                        
      marginBottom: 16,
    },
    logoutText: {
      color: '#FF4444',
      fontSize: 16,
      fontWeight: 'bold',
    },
  });
