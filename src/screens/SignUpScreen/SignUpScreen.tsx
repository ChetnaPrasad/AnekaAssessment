import React from 'react';
import {
  View,
  Text,
  Image,
  ScrollView,
  useWindowDimensions,
} from 'react-native';
import { useNavigation, NavigationProp } from '@react-navigation/native';

import InputField from '../../components/InputField/InputField';
import Button from '../../components/Button/Button';
import SocialButton from '../../components/Button/SocialButton';

import { getStyles } from './SignUpScreenStyle';

type RootStackParamList = {
  SignIn: undefined;
  SignUp: undefined;
};

const SignUpScreen = () => {
  const { width, height } = useWindowDimensions(); 
  const navigation = useNavigation<NavigationProp<RootStackParamList>>();

  const styles = getStyles(width, height);

  return (
    <ScrollView
      contentContainerStyle={styles.scrollContainer}
      showsVerticalScrollIndicator={false}
    >
      <View style={styles.container}>
        <View style={styles.formContainer}>

          <Image
            source={require('../../assets/images/Maskgrouplogo.png')}
            style={styles.logo}
          />

          <Text style={styles.title}>Create Account</Text>

          <Text style={styles.subtitle}>
            Create Account and explore seamless designs of jewellery.
          </Text>

          <InputField placeholder="Full Name" />
          <InputField placeholder="Email/Phone Number" />
          <InputField placeholder="Password" secureTextEntry />

          <View style={styles.orContainer}>
            <View style={styles.line} />
            <Text style={styles.orText}>Or</Text>
            <View style={styles.line} />
          </View>

          <View style={styles.socialRow}>
            <SocialButton title="Facebook" />
            <SocialButton title="Google" />
          </View>

          <Button title="Create Account" onPress={() => navigation.navigate('SignIn')} />

          <View style={styles.termsRow}>
            <View style={styles.checkbox} />
            <Text style={styles.termsText}>
              I’m agree to The Terms of Service and Privacy Policy
            </Text>
          </View>
          <Text style={styles.footer}>
            Do you have account?{' '}
            <Text style={styles.signIn}>Sign In</Text>
          </Text>

        </View>
      </View>
    </ScrollView>
  );
};

export default SignUpScreen;