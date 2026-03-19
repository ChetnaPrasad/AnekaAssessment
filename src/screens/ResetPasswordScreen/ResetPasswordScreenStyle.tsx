import { StyleSheet } from 'react-native';

export const ResetPasswordScreenStyle = (width: number, height: number) =>
  StyleSheet.create({
    scrollContainer: {
      flexGrow: 1,
      backgroundColor: '#F8F8F8',
    },

    container: {
      flex: 1,
      alignItems: 'center',
      justifyContent: 'space-between', 
      paddingTop: height * 0.08,
      paddingBottom: height * 0.04,
    },

    formContainer: {
      width: '90%',
      maxWidth: 420,
      alignItems: 'center',
    },

    logo: {
      width: width * 0.8,
      height: width * 0.2,
      resizeMode: 'contain',
      marginBottom: 25,
    },

    title: {
      fontSize: 22,
      fontWeight: '700',
      marginBottom: 8,
      color: '#6B0F1A',
    },

    subtitle: {
      fontSize: 13,
      textAlign: 'center',
      color: '#777',
      marginBottom: 25,
      paddingHorizontal: 10,
    },

    bottomSection: {
      width: '90%',
      alignItems: 'center',
    },

    loader: {
      position: 'absolute',
      left: 20,
      top: '35%',
    },
  });