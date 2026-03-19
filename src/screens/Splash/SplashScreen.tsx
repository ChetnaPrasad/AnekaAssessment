import React, { useEffect } from 'react';
import { View, Image, StatusBar, ImageBackground } from 'react-native';

import { SplashScreenStyles } from './SplashScreenStyle';

const imageStyle = {
  opacity: 0.35,
  tintColor: '#8A2A33',
};

const SplashScreen = ({ navigation }: any) => {
  useEffect(() => {
    setTimeout(() => {
      navigation.replace('SignUp');
    }, 2000);
  }, [navigation]);

  return (
    <View style={SplashScreenStyles.wrapper}>
      <StatusBar backgroundColor="#59151F" barStyle="light-content" />

      <ImageBackground
        source={require('../../assets/images/Vector.png')}
        resizeMode="cover"
        style={SplashScreenStyles.background}
        imageStyle={imageStyle}
      >
        <Image
          source={require('../../assets/images/logo.png')}
          style={SplashScreenStyles.logo}
          resizeMode="contain"
        />
      </ImageBackground>
    </View>
  );
};

export default SplashScreen;
