import React from 'react';
import {
  ScrollView,
  Image,
  FlatList,
  View,
  Text,
} from 'react-native';
import Layout from '../../layout/Layout';
import CategorySectionTwo from '../../components/Cards/CategorySectionTwo';
import { HomeScreenSectionData } from '../../components/Data/HomeScreenSectionData';
import CategoryGrid from '../../components/Cards/CategoryGrid';
import { categoryData } from '../../components/Data/CategoryData';
import { HomeScreenStyles } from './HomeScreenStyle';
import ProductCard from '../../components/Cards/ProductCard';
import { ProductData } from '../../components/Data/ProductData';


const HomeScreenSection = () => {
  return (
    <Layout>
      <ScrollView>
       <View>
      <CategorySectionTwo
        data={HomeScreenSectionData}
        onPress={(item) => console.log(item.title)}
      />
    </View>
     <View>
      <CategoryGrid data={categoryData} />
    </View>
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
            source={require('../../assets/images/Amara.png')}
            style={HomeScreenStyles.cutstoneImage}
            resizeMode="cover"
          />
        </View>
      </ScrollView>
    </Layout>
  );
};

export default HomeScreenSection;

