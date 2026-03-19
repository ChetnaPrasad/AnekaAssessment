import React, { useState } from 'react';
import {
  View,
  TextInput,
  TouchableOpacity,
  Image,
} from 'react-native';

import { COLORS } from '../../commonStyle/colors';
import { InputFieldStyles } from './InputFieldStyle';

interface Props {
  placeholder: string;
  secureTextEntry?: boolean;
  leftIcon?: any;
}

const InputField: React.FC<Props> = ({
  placeholder,
  secureTextEntry = false,
  leftIcon,
}) => {
  const [isPasswordVisible, setIsPasswordVisible] = useState(false);

  return (
    <View style={InputFieldStyles.container}>
      <View style={InputFieldStyles.inputWrapper}>

        {/* Left Icon */}
        {leftIcon && (
          <Image source={leftIcon} style={InputFieldStyles.leftIcon} />
        )}

        {/* Input */}
        <TextInput
          placeholder={placeholder}
          placeholderTextColor={COLORS.textSecondary}
          secureTextEntry={secureTextEntry && !isPasswordVisible}
          style={InputFieldStyles.input}
        />

        {/* Eye Icon */}
        {secureTextEntry && (
          <TouchableOpacity
            onPress={() => setIsPasswordVisible(!isPasswordVisible)}
          >
            <Image
              source={
                isPasswordVisible
                  ? require('../../assets/images/show.png')
                  : require('../../assets/images/hide.png')
              }
              style={InputFieldStyles.eyeIcon}
            />
          </TouchableOpacity>
        )}

      </View>
    </View>
  );
};

export default InputField;