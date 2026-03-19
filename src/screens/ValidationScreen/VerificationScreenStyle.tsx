import { StyleSheet } from 'react-native';

export const VerificationScreenStyle = (width: number, height: number) =>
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
      color: '#57151F',
    },

    subtitle: {
      fontSize: 13,
      textAlign: 'center',
      color: '#777',
      marginBottom: 30,
      paddingHorizontal: 10,
    },

    otpContainer: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      width: '80%',
      marginTop: 10,
    },

    otpInput: {
      width: width * 0.14,
      height: width * 0.16,
      backgroundColor: '#F1F1F1',
      borderRadius: 12,
      textAlign: 'center',
      fontSize: 18,
      borderWidth: 1,
      borderColor: '#E0E0E0',
    },

    bottomSection: {
      width: '90%',
      alignItems: 'center',
    },

    footer: {
      marginTop: 20,
      fontSize: 13,
      color: '#333',
    },

    resend: {
      color: '#57151F',
      fontWeight: '600',
    },
  });