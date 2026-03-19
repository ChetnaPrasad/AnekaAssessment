import { Dimensions, StyleSheet } from "react-native";

const { width } = Dimensions.get('window');

const CARD_WIDTH = width * 0.6;


export const ProductCardStyles = StyleSheet.create({
  card: {
    width: CARD_WIDTH,
    backgroundColor: '#fff',
    borderRadius: 20,
    padding: 12,
    marginRight: 14,
    elevation: 4,
    shadowColor: '#000',
    shadowOpacity: 0.08,
    shadowRadius: 6,
    shadowOffset: { width: 0, height: 2 },
  },

  imageContainer: {
    backgroundColor: '#F6F6F6',
    borderRadius: 18,
    height: width * 0.38,
    overflow: 'hidden',
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#EDEDED',
  },

  image: {
  width: '100%',
  height: '100%',
  resizeMode: 'cover',
  },
  rating: {
    position: 'absolute',
    top: 12,
    left: 12,
    backgroundColor: '#F4ECEC',
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 14,
  },

  ratingText: {
    fontSize: 12,
    color: '#8B5E00',
    fontWeight: '500',
  },
  heart: {
    position: 'absolute',
    top: 12,
    right: 12,
    padding: 6,
    borderRadius: 14,
  },

  icon: {
    width: 16,
    height: 16,
    resizeMode: 'contain',
  },
  title: {
    marginTop: 10,
    fontSize: width * 0.04,
    color: '#333',
    fontWeight: '500',
  },
  priceRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 8,
  },
  priceContainer: {
  flexDirection: 'row',
  alignItems: 'center',
},

  price: {
    fontSize: width * 0.045,
    fontWeight: 'bold',
    color: '#8B0000',
  },

  oldPrice: {
    fontSize: width * 0.03,
    textDecorationLine: 'line-through',
    color: '#999',
    marginLeft: 6,
  },
  cartBtn: {
    backgroundColor: '#F3E3E3',
    padding: 10,
    borderRadius: 14,
    justifyContent: 'center',
    alignItems: 'center',
  },

  cartIcon: {
    width: 18,
    height: 18,
    resizeMode: 'contain',
  },
});