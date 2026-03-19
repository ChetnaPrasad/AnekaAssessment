import { StyleSheet, Dimensions } from "react-native";

const width = Dimensions.get('window').width;

export const HomeScreenStyles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },

  contentContainer: {
    paddingBottom: width * 0.05,
  },

  banner: {
    width: '100%',
    height: width * 0.55,
  },

  productWrapper: {
    marginTop: width * 0.04,
  },

  productList: {
    paddingLeft: width * 0.04,
    paddingRight: width * 0.02,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: width * 0.04,
    marginBottom: width * 0.03,
  },

  title: {
    fontSize: width * 0.045,
    fontWeight: '600',
  },

  viewAll: {
    fontSize: width * 0.035,
    color: '#8B0000',
  },
  cutstoneWrapper: {
    marginTop: width * 0.04,
    marginHorizontal: width * 0.04,
    borderRadius: 16,
    overflow: 'hidden',
  },

  cutstoneImage: {
    width: '100%',
    height: width * 0.45,
  },
});