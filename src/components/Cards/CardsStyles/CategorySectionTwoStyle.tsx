import { Dimensions, StyleSheet } from 'react-native';

const { width } = Dimensions.get('window');

const ITEM_SIZE = width * 0.18; 

 export const CategorySectionTwoStyle = StyleSheet.create({
  container: {
    backgroundColor: '#F4ECEC',
    paddingVertical: width * 0.025,
  },

  listContainer: {
    paddingHorizontal: width * 0.02,
  },

  itemContainer: {
    alignItems: 'center',
    marginHorizontal: width * 0.02,
  },

 imageWrapper: {
  width: ITEM_SIZE,
  height: ITEM_SIZE,
  borderRadius: ITEM_SIZE / 2,
  borderWidth: 1,
  borderColor: '#E5D3C5',
  overflow: 'hidden', 
},

image: {
  width: '100%',
  height: '100%',
  resizeMode: 'cover', 
},

  title: {
    marginTop: width * 0.015,
    fontSize: width * 0.03,
    color: '#333',
  },

  sectionImage: {
    width: '100%',
    height: width * 0.45, 
    resizeMode: 'cover',
    marginTop: width * 0.03,
  },
});