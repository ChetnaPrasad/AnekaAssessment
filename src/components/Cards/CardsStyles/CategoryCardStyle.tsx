import { StyleSheet, Dimensions } from "react-native";

const { width } = Dimensions.get('window');
const PADDING = width * 0.04;
const GAP = 8;
const CARD_WIDTH = (width - PADDING * 2 - GAP * 2) / 3;

export const CategoryCardStyles = StyleSheet.create({
  card: {
    width: CARD_WIDTH,
    height: width * 0.28,
    borderRadius: 14,
    overflow: 'hidden',
    justifyContent: 'flex-end',
    marginBottom: GAP,
  },

  imageStyle: {
    borderRadius: 14,
  },

  text: {
    textAlign: 'left',
    fontSize: width * 0.032,
    paddingVertical: 4,
    color: '#333',
  },
});