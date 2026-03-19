import { StyleSheet, Dimensions } from "react-native";

const { width } = Dimensions.get('window');

export const HeaderStyles = StyleSheet.create({
  container: {
    width: '100%',
    height: width * 0.16,
    backgroundColor: '#fff',
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: width * 0.04,
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
  },

  logo: {
    width: width * 0.35,
    height: width * 0.1,
  },

  right: {
    flexDirection: 'row',
    alignItems: 'center',
  },

  icon: {
    width: width * 0.06,
    height: width * 0.06,
    marginLeft: width * 0.04,
    resizeMode: 'contain',
  },
});