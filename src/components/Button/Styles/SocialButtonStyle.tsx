import { StyleSheet } from 'react-native';

export const SocialButtonStyles = StyleSheet.create({
  container: {
    flex: 1,
    height: 45,
    backgroundColor: '#F1F1F1',
    borderRadius: 12,
    justifyContent: 'center',
    marginHorizontal: 5,
  },

  inner: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },

  icon: {
    width: 18,
    height: 18,
    marginRight: 8,
  },

  text: {
    fontSize: 14,
    fontWeight: '500',
  },
});