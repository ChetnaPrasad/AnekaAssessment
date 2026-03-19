import React from 'react';
import { TouchableOpacity, Text } from 'react-native';
import { ButtonStyles } from './Styles/ButtonStyle';

type ButtonProps = {
  title: string;
  onPress?: () => void;
  disabled?: boolean;
};

const Button = ({ title, onPress, disabled }: ButtonProps) => {
  return (
    <TouchableOpacity
      style={[ButtonStyles.button, disabled && ButtonStyles.disabled]}
      onPress={disabled ? undefined : onPress}
      disabled={disabled}
    >
      <Text style={ButtonStyles.text}>{title}</Text>
    </TouchableOpacity>
  );
};

export default Button;