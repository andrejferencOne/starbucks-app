import { View, TouchableOpacity, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

type Props = {
  active: string;
  onNavigate: (screen: string) => void;
};

const tabs: { name: string; icon: keyof typeof Ionicons.glyphMap; iconActive: keyof typeof Ionicons.glyphMap }[] = [
  { name: 'Home', icon: 'home-outline', iconActive: 'home' },
  { name: 'Search', icon: 'search-outline', iconActive: 'search' },
  { name: 'Cart', icon: 'bag-outline', iconActive: 'bag' },
  { name: 'Profile', icon: 'person-outline', iconActive: 'person' },
];

export default function BottomNav({ active, onNavigate }: Props) {
  return (
    <View style={styles.wrapper}>
      <View style={styles.container}>
        {tabs.map(tab => {
          const isActive = active === tab.name;
          return (
            <TouchableOpacity
              key={tab.name}
              style={styles.tab}
              onPress={() => onNavigate(tab.name)}
            >
              <Ionicons
                name={isActive ? tab.iconActive : tab.icon}
                size={24}
                color={isActive ? '#FFFFFF' : 'rgba(255,255,255,0.55)'}
              />
            </TouchableOpacity>
          );
        })}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    position: 'absolute',
    bottom: 32,
    left: 0,
    right: 0,
    alignItems: 'center',
  },
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 28,
    paddingVertical: 14,
    borderRadius: 40,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.35)',
    backgroundColor: 'rgba(20,20,20,0.8)',
    width: 240,
    gap: 8,
  },
  tab: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
