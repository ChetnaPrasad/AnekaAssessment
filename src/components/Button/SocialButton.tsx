import React from 'react';
import { TouchableOpacity, Text, View, Image } from 'react-native';
import { SocialButtonStyles } from './Styles/SocialButtonStyle';

interface Props {
  title: string;
}

const SocialButton: React.FC<Props> = ({ title }) => {

  const getIcon = () => {
    if (title === 'Facebook') {
      return require('../../assets/images/_Facebook.png');
    }
    if (title === 'Google') {
      return require('../../assets/images/_Google.png');
    }
    return null;
  };

  return (
    <TouchableOpacity style={SocialButtonStyles.container}>
      <View style={SocialButtonStyles.inner}>

        {/* 🔥 Image Icon */}
        <Image
          source={getIcon()}
          style={SocialButtonStyles.icon}
          resizeMode="contain"
        />

        {/* Text */}
        <Text style={SocialButtonStyles.text}>{title}</Text>

      </View>
    </TouchableOpacity>
  );
};

export default SocialButton;