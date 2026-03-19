import React, { useState } from 'react';
import {
  View,
  Text,
  Image,
  ScrollView,
  useWindowDimensions,
  ActivityIndicator,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';

import InputField from '../../components/InputField/InputField';
import Button from '../../components/Button/Button';
import { ResetPasswordScreenStyle } from './ResetPasswordScreenStyle';

const ResetPasswordScreen = () => {
  const { width, height } = useWindowDimensions();
  const navigation = useNavigation();
  

  const [loading, setLoading] = useState(false);

  const handleSubmit = () => {
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      navigation.navigate('Home');
    }, 2000);
  };

  return (
    <ScrollView contentContainerStyle={ResetPasswordScreenStyle(width, height).scrollContainer}>
      <View style={ResetPasswordScreenStyle(width, height).container}>
        <View style={ResetPasswordScreenStyle(width, height).formContainer}>
          <Image
            source={require('../../assets/images/Maskgrouplogo.png')}
            style={ResetPasswordScreenStyle(width, height).logo}
          />
          <Text style={ResetPasswordScreenStyle(width, height).title}>Reset Password</Text>
          <Text style={ResetPasswordScreenStyle(width, height).subtitle}>
            Create New Password and Login to your account
          </Text>
          <InputField placeholder="New Password" secureTextEntry />
          <InputField placeholder="Confirm Password" secureTextEntry />

        </View>
        <View style={ResetPasswordScreenStyle(width, height).bottomSection}>
          <Button
            title={loading ? 'Submitting...' : 'Submitting...'}
            onPress={handleSubmit}
            disabled={loading}
          />
          {loading && (
            <ActivityIndicator
              style={ResetPasswordScreenStyle(width, height).loader}
              size="small"
              color="#fff"
            />
          )}
        </View>

      </View>
    </ScrollView>
  );
};

export default ResetPasswordScreen;