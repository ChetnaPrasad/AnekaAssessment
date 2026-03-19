import { StyleSheet, Dimensions } from "react-native";

const width = Dimensions.get('window').width;

export const FooterStyles = StyleSheet.create({
  container: {
    width: '100%',
    height: width * 0.18,
    backgroundColor: '#F8F8F8',
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'center',
    borderTopWidth: 1,
    borderTopColor: '#eee',
  },

  tab: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: width * 0.02,
    paddingHorizontal: width * 0.03,
    borderRadius: 20,
  },

  activeTab: {
    flexDirection: 'row',
    backgroundColor: '#F3E3E3', 
    paddingHorizontal: width * 0.04,
    paddingVertical: width * 0.02,
    borderRadius: 25,
  },

  icon: {
    width: width * 0.06,
    height: width * 0.06,
    resizeMode: 'contain',
  },

  activeText: {
    marginLeft: 6,
    fontSize: width * 0.035,
    color: '#6B1E1E',
    fontWeight: '500',
  },
});