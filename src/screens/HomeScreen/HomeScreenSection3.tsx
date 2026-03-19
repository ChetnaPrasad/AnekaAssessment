import React from 'react';
import {
  ScrollView,
  View,
  StyleSheet,
  Dimensions,
  FlatList,
  Text
} from 'react-native';
import Layout from '../../layout/Layout';
import WeddingBanner from '../../components/Category/WeddingBanner';
import StackCard from '../../components/Cards/StackCard';
import { HomeScreenStyles } from './HomeScreenStyle';
import { ProductData } from '../../components/Data/ProductData';
import ProductCard from '../../components/Cards/ProductCard';

const { width } = Dimensions.get('window');

const HomeScreenSection3 = () => {
  return (
    <Layout>
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.container}
      >
        <View style={styles.section}>
          <WeddingBanner />
        </View>
        <View style={styles.stackSection}>
          <StackCard />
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
      </ScrollView>
    </Layout>
  );
};

export default HomeScreenSection3;

const styles = StyleSheet.create({
  container: {
    paddingBottom: width * 0.05,
  },

  section: {
    marginTop: width * 0.04,
  },

  stackSection: {
    marginTop: 10, 
  },
});