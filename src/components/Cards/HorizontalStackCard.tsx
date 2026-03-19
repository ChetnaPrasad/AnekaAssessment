import React from 'react';
import {
  View,
  Image,
  Text,
  StyleSheet,
  Dimensions,
  TouchableOpacity,
} from 'react-native';

const { width } = Dimensions.get('window');

const CARD_WIDTH = width * 0.9;
const CARD_HEIGHT = width * 0.55;

const HorizontalStackCard = () => {
  return (
    <View style={styles.container}>

      {/* 🔹 Back Card */}
      <Image
        source={require('../../assets/images/bride4.png')}
        style={[styles.card, styles.backCard]}
        resizeMode="cover"
      />

      {/* 🔹 Main Card */}
      <View style={styles.card}>
        <Image
          source={require('../../assets/images/bride4.png')}
          style={styles.image}
        />

        {/* 🔹 Top Right Arrow */}
        <TouchableOpacity style={styles.arrowBtn}>
          <Text style={styles.arrow}>↗</Text>
        </TouchableOpacity>
        
      </View>
    </View>
  );
};

export default HorizontalStackCard;

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    justifyContent: 'center',
    marginVertical: 20,
    height: CARD_HEIGHT + 40, 
    position: 'relative',
  },

  card: {
    width: CARD_WIDTH,
    height: CARD_HEIGHT,
    borderRadius: 20,
    overflow: 'hidden',
    position: 'absolute',
  },

  backCard: {
    transform: [{ translateX: -25 }, { translateY: 10 }],
    opacity: 0.5,
  },

  image: {
    width: '100%',
    height: '100%',
    resizeMode: 'cover',
  },

  arrowBtn: {
    position: 'absolute',
    top: 12,
    right: 12,
    backgroundColor: 'rgba(0,0,0,0.4)',
    width: 36,
    height: 36,
    borderRadius: 10,
    justifyContent: 'center',
    alignItems: 'center',
  },

  arrow: {
    color: '#fff',
    fontSize: 16,
  },

  textContainer: {
    position: 'absolute',
    bottom: 15,
    left: 15,
  },

  text: {
    color: '#fff',
    fontSize: width * 0.04,
    fontWeight: '600',
  },
});