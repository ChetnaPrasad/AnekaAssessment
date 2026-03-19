import React from 'react';
import {
  ScrollView,
  Image,
  FlatList,
  View,
  Text,
} from 'react-native';
import Layout from '../../layout/Layout';
import CategorySection from '../../components/Cards/CategorySection';
import ProductCard from '../../components/Cards/ProductCard';
import { HomeScreenStyles } from './HomeScreenStyle';
import { ProductData } from '../../components/Data/ProductData';



const HomeScreen = () => {
  return (
    <Layout>
      <ScrollView
        style={HomeScreenStyles.container}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={HomeScreenStyles.contentContainer}
      >
        <Image
          source={require('../../assets/images/HomeBanner.png')}
          style={HomeScreenStyles.banner}
          resizeMode="cover"
        />
        <CategorySection />
        <View style={HomeScreenStyles.productWrapper}>
          <View style={HomeScreenStyles.header}>
            <Text style={HomeScreenStyles.title}>New Arrival</Text>
            <Text style={HomeScreenStyles.viewAll}>View All</Text>
          </View>
          <FlatList
            data={ProductData}
            horizontal
            scrollEnabled={false}
            showsHorizontalScrollIndicator={false}
            keyExtractor={(_, index) => index.toString()}
            contentContainerStyle={HomeScreenStyles.productList}
            renderItem={({ item }) => <ProductCard {...item} />}
          />
        </View>
        <View style={HomeScreenStyles.cutstoneWrapper}>
          <Image
            source={require('../../assets/images/cutstone.png')}
            style={HomeScreenStyles.cutstoneImage}
            resizeMode="cover"
          />
        </View>
      </ScrollView>
    </Layout>
  );
};

export default HomeScreen;

