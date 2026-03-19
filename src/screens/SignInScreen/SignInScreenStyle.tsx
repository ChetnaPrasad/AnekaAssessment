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
      marginBottom: 20,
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
      marginBottom: 25,
      color: '#777',
      paddingHorizontal: 10,
    },

    forgot: {
      alignSelf: 'flex-end',
      fontSize: 12,
      marginTop: 8,
      marginBottom: 15,
      color: '#333',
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
      color: '#777',
    },

    socialRow: {
      flexDirection: 'row',
      width: '100%',
      justifyContent: 'space-between',
      marginBottom: 20,
    },

    footer: {
      marginTop: 25,
      fontSize: 13,
      color: '#333',
    },

    signUp: {
      color: '#57151F',
      fontWeight: '600',
    },
  });