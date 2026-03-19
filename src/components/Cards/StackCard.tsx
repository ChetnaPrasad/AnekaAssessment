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

const CARD_WIDTH = width * 0.75;
const CARD_HEIGHT = width * 0.95;

const StackCard = () => {
  return (
    <View style={styles.container}>
      <Image
        source={require('../../assets/images/bride2.png')}
        style={[styles.card, styles.backCard2]}
        resizeMode="cover"
      />
      <Image
        source={require('../../assets/images/bride3.png')}
        style={[styles.card, styles.backCard1]}
        resizeMode="cover"
      />
      <View style={styles.card}>
        <Image
          source={require('../../assets/images/bride1.png')}
          style={styles.image}
        />
        <View style={styles.overlay}>
          <Text style={styles.text}>Wedding Collection</Text>

          <TouchableOpacity style={styles.arrowBtn}>
            <Text style={styles.arrow}>→</Text>
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
};

export default StackCard;

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    justifyContent: 'center',
    marginVertical: 20,

    height: Dimensions.get('window').width * 0.95, 
    position: 'relative', 
  },

  card: {
    width: CARD_WIDTH,
    height: CARD_HEIGHT,
    borderRadius: 20,
    overflow: 'hidden',
    position: 'absolute',
  },

  backCard1: {
    transform: [{ translateX: -20 }, { translateY: 10 }],
    opacity: 0.7,
  },

  backCard2: {
    transform: [{ translateX: -35 }, { translateY: 20 }],
    opacity: 0.4,
  },

  image: {
    width: '100%',
    height: '100%',
    resizeMode: 'cover',
  },

  overlay: {
    position: 'absolute',
    bottom: 15,
    left: 15,
    right: 15,
    backgroundColor: '#F4F4F4',
    borderRadius: 30,
    paddingVertical: 10,
    paddingHorizontal: 15,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },

  text: {
    fontSize: width * 0.035,
    fontWeight: '600',
    color: '#333',
  },

  arrowBtn: {
    backgroundColor: '#7B1E23',
    width: 35,
    height: 35,
    borderRadius: 18,
    justifyContent: 'center',
    alignItems: 'center',
  },

  arrow: {
    color: '#fff',
    fontSize: 16,
  },
});