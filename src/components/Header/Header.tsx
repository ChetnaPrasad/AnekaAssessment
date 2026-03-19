import React from 'react';
import {
  View,
  Image,
  TouchableOpacity,
} from 'react-native';
import { HeaderStyles } from './HeaderStyle';



const Header = () => {
  return (
    <View style={HeaderStyles.container}>
      
      {/* LEFT LOGO */}
      <Image
        source={require('../../assets/images/Maskgrouplogo.png')}
        style={HeaderStyles.logo}
        resizeMode="contain"
      />

      {/* RIGHT ICON IMAGES */}
      <View style={HeaderStyles.right}>
        <TouchableOpacity>
          <Image
            source={require('../../assets/images/search-normal.png')}
            style={HeaderStyles.icon}
          />
        </TouchableOpacity>

        <TouchableOpacity>
          <Image
            source={require('../../assets/images/heart.png')}
            style={HeaderStyles.icon}
          />
        </TouchableOpacity>

        <TouchableOpacity>
          <Image
            source={require('../../assets/images/bag-2.png')}
            style={HeaderStyles.icon}
          />
        </TouchableOpacity>
      </View>
    </View>
  );
};

export default Header;

