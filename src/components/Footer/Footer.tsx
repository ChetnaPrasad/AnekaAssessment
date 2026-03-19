
import React, { useState } from 'react';
import {
  View,
  Image,
  TouchableOpacity,
  Text,
} from 'react-native';
import { FooterStyles } from './FooterStyle';



const Footer = () => {
  const [activeTab, setActiveTab] = useState('Home');

  const tabs = [
    {
      name: 'Home',
      icon: require('../../assets/images/home S.png'),
    },
    {
      name: 'Collection',
      icon: require('../../assets/images/Collection.png'),
    },
    {
      name: 'bag-2',
      icon: require('../../assets/images/bag-2.png'),
    },
    {
      name: 'profile',
      icon: require('../../assets/images/profile.png'),
    },
  ];

  return (
    <View style={FooterStyles.container}>
      {tabs.map((tab, index) => {
        const isActive = activeTab === tab.name;

        return (
          <TouchableOpacity
            key={index}
            style={[FooterStyles.tab, isActive && FooterStyles.activeTab]}
            onPress={() => setActiveTab(tab.name)}
          >
            <Image source={tab.icon} style={FooterStyles.icon} />

            {isActive && (
              <Text style={FooterStyles.activeText}>{tab.name}</Text>
            )}
          </TouchableOpacity>
        );
      })}
    </View>
  );
};

export default Footer;

