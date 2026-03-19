import { StyleSheet, Dimensions } from "react-native";

const { width } = Dimensions.get('window');

export const CategorySectionStyles = StyleSheet.create({
  container: {
    paddingHorizontal: width * 0.04,
    paddingTop: width * 0.04,
  },

  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },

  title: {
    fontSize: width * 0.045,
    fontWeight: '600',
    
  },

  viewAll: {
    fontSize: width * 0.035,
    color: '#8B0000',
  },

  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    marginTop: width * 0.03,
  },
});