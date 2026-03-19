import React from 'react';
import {
  View,
  Text,
  Image,
  ScrollView,
  useWindowDimensions,
  TouchableOpacity,
} from 'react-native';
import { useNavigation, NavigationProp } from '@react-navigation/native';

import InputField from '../../components/InputField/InputField';
import Button from '../../components/Button/Button';
import SocialButton from '../../components/Button/SocialButton';

import { getStyles } from './SignInScreenStyle';

type RootStackParamList = {
  Verification: undefined;
};

const SignInScreen = () => {
  const { width, height } = useWindowDimensions();
  const styles = getStyles(width, height);
  const navigation = useNavigation<NavigationProp<RootStackParamList>>();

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
          <Text style={styles.title}>Welcome</Text>
          <Text style={styles.subtitle}>
            Hello there, login to your account and explore your jewellery
          </Text>
          <InputField placeholder="Email" />
          <InputField placeholder="Password" secureTextEntry />

          <TouchableOpacity onPress={() => navigation.navigate('Verification')}>
            <Text style={styles.forgot}>Forget Password?</Text>
          </TouchableOpacity>

          <View style={styles.orContainer}>
            <View style={styles.line} />
            <Text style={styles.orText}>Or</Text>
            <View style={styles.line} />
          </View>

          <View style={styles.socialRow}>
            <SocialButton title="Facebook" />
            <SocialButton title="Google" />
          </View>
          <Button title="Log In" />

          <Text style={styles.footer}>
            Don’t have account?{' '}
            <Text style={styles.signUp}>Sign Up</Text>
          </Text>

        </View>
      </View>
    </ScrollView>
  );
};

export default SignInScreen;