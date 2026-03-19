import React, { useState } from 'react';
import {
  View,
  Text,
  ImageBackground,
  StyleSheet,
  Dimensions,
  FlatList,
  TouchableOpacity,
  Image,
} from 'react-native';

const { width } = Dimensions.get('window');

const categories = [
  { id: '1', title: 'Necklace', icon: require('../../assets/images/Necklace.png') },
  { id: '2', title: 'Earring', icon: require('../../assets/images/Necklace.png') },
  { id: '3', title: 'Ring', icon: require('../../assets/images/Necklace.png') },
  { id: '4', title: 'Bracelet', icon: require('../../assets/images/Necklace.png') },
];

const WeddingBanner = () => {
  const [active, setActive] = useState('1');

  return (
    <View style={styles.container}>
      
      {/* ✅ Banner with text */}
      <ImageBackground
        source={require('../../assets/images/WeddingRing.png')}
        style={styles.banner}
        imageStyle={styles.bannerRadius}
      />

      {/* ✅ Chips */}
      <FlatList
        data={categories}
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.chipContainer}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => {
          const isActive = item.id === active;

          return (
            <TouchableOpacity
              style={[styles.chip, isActive && styles.activeChip]}
              onPress={() => setActive(item.id)}
            >
              <View style={styles.iconCircle}>
                <Image source={item.icon} style={styles.iconImage} />
              </View>

              <Text
                style={[styles.chipText, isActive && styles.activeText]}
              >
                {item.title}
              </Text>
            </TouchableOpacity>
          );
        }}
      />
    </View>
  );
};

export default WeddingBanner;

const styles = StyleSheet.create({
  container: {
  paddingVertical: width * 0.03,
  backgroundColor: '#fff',
  paddingHorizontal: 0,
},

  banner: {
  width: '100%',
  height: width * 0.45,
  justifyContent: 'center',
  paddingHorizontal: width * 0.05,

  borderRadius: 15,
  overflow: 'hidden',

  marginHorizontal: width * 0.04, 
},
  bannerRadius: {
    borderRadius: 15,
  },

  smallText: {
    color: '#fff',
    fontSize: width * 0.045,
  },

  bigText: {
    color: '#fff',
    fontSize: width * 0.08,
    fontWeight: 'bold',
    letterSpacing: 2,
  },

  subText: {
    color: '#CFEAE6',
    fontSize: width * 0.035,
    marginTop: 4,
  },

  chipContainer: {
    marginTop: width * 0.04,
    paddingHorizontal: width * 0.04,
  },

  chip: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F2F2F2',
    paddingVertical: 8,
    paddingHorizontal: 12,
    borderRadius: 25,
    marginRight: 10,
  },

  activeChip: {
    backgroundColor: '#7B1E23',
  },

  chipText: {
    marginLeft: 6,
    fontSize: width * 0.032,
    color: '#333',
  },

  activeText: {
    color: '#fff',
  },

  iconCircle: {
    width: 22,
    height: 22,
    borderRadius: 11,
    backgroundColor: '#fff',
    justifyContent: 'center',
    alignItems: 'center',
  },

  iconImage: {
    width: 12,
    height: 12,
    resizeMode: 'contain',
  },
});