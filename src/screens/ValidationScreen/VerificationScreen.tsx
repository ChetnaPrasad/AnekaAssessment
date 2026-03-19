import React, { useRef, useState } from 'react';
import {
  View,
  Text,
  Image,
  ScrollView,
  TextInput,
  useWindowDimensions,
} from 'react-native';
import { useNavigation, NavigationProp } from '@react-navigation/native';

import Button from '../../components/Button/Button';
import { VerificationScreenStyle } from './VerificationScreenStyle';

type RootStackParamList = {
  ResetPassword: undefined;
};

const VerificationScreen = () => {
  const { width, height } = useWindowDimensions();
  const navigation = useNavigation<NavigationProp<RootStackParamList>>();

  const [otp, setOtp] = useState(['', '', '', '']);
  const inputs = useRef<TextInput[]>([]);

  const handleChange = (text: string, index: number) => {
    const newOtp = [...otp];
    newOtp[index] = text;
    setOtp(newOtp);

    if (text && index < 3) {
      inputs.current[index + 1]?.focus();
    }
  };

  return (
    <ScrollView
      contentContainerStyle={VerificationScreenStyle(width, height).scrollContainer}
      showsVerticalScrollIndicator={false}
    >
      <View style={VerificationScreenStyle(width, height).container}>

       
        <View style={VerificationScreenStyle(width, height).formContainer}>

          <Image
            source={require('../../assets/images/Maskgrouplogo.png')}
            style={VerificationScreenStyle(width, height).logo}
          />

          <Text style={VerificationScreenStyle(width, height).title}>Verification Code</Text>


          <Text style={VerificationScreenStyle(width, height).subtitle}>
            Enter the OTP code we just sent you on your registered Email address
          </Text>

          <View style={VerificationScreenStyle(width, height).otpContainer}>
            {otp.map((digit, index) => (
              <TextInput
                key={index}
                ref={(ref) => {
                  if (ref) inputs.current[index] = ref;
                }}
                style={VerificationScreenStyle(width, height).otpInput}
                keyboardType="number-pad"
                maxLength={1}
                value={digit}
                onChangeText={(text) => handleChange(text, index)}
                onKeyPress={({ nativeEvent }) => {
                  if (
                    nativeEvent.key === 'Backspace' &&
                    index > 0 &&
                    !otp[index]
                  ) {
                    inputs.current[index - 1]?.focus();
                  }
                }}
              />
            ))}
          </View>
        </View>

        <View style={VerificationScreenStyle(width, height).bottomSection}>
          <Button title="Reset Password" onPress={() => navigation.navigate('ResetPassword')} />

          <Text style={VerificationScreenStyle(width, height).footer}>
            Didn’t get OTP?{' '}
            <Text style={VerificationScreenStyle(width, height).resend}>Resend OTP</Text>
          </Text>
        </View>

      </View>
    </ScrollView>
  );
};

export default VerificationScreen;