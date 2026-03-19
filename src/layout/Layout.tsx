
import React from 'react';
import { View } from 'react-native';
import Header from '../components/Header/Header';
import Footer from '../components/Footer/Footer';
import { LayoutStyle } from './LayoutStyle';

const Layout = ({ children }: any) => {
  return (
    <View style={LayoutStyle.container}>
      <Header />

      <View style={LayoutStyle.content}>
        {children}
      </View>

      <Footer />
    </View>
  );
};

export default Layout;

