import { StyleSheet } from 'react-native';

export const getStyles = (width: number, height: number) =>
  StyleSheet.create({

    scrollContainer: {
      flexGrow: 1,
      backgroundColor: '#F8F8F8',
    },

    container: {
      flex: 1,
      alignItems: 'center',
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
      marginBottom: 12,
    },

    title: {
      fontSize: 22,
      fontWeight: '700',
      marginBottom: 5,
      color: '#57151F',
    },

    subtitle: {
      fontSize: 13,
      textAlign: 'center',
      width: '100%',
      marginBottom: 20,
    },

    orContainer: {
      flexDirection: 'row',
      alignItems: 'center',
      width: '100%',
      marginVertical: 15,
    },

    line: {
      flex: 1,
      height: 1,
      backgroundColor: '#E0E0E0',
    },

    orText: {
      marginHorizontal: 10,
      fontSize: 13,
    },

    socialRow: {
      flexDirection: 'row',
      width: '100%',
      justifyContent: 'space-between',
      marginBottom: 10,
    },

    termsRow: {
      flexDirection: 'row',
      alignItems: 'center',
      width: '100%',
      marginTop: 15,
    },

    checkbox: {
      width: 18,
      height: 18,
      borderWidth: 1,
      borderColor: '#E0E0E0',
      marginRight: 8,
      borderRadius: 4,
    },

    termsText: {
      fontSize: 12,
      flex: 1,
    },

    footer: {
      marginTop: 20,
      fontSize: 13,
    },

    signIn: {
      color: '#6B0F1A',
      fontWeight: '600',
    },
  });