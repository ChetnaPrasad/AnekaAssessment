import React from 'react';
import {
  ScrollView,
  Image,
  FlatList,
  View,
  Text,
  Dimensions,
  StyleSheet,
} from 'react-native';
import Layout from '../../layout/Layout';
import ProductCard from '../../components/Cards/ProductCard';
import { ProductData } from '../../components/Data/ProductData';
import HorizontalStackCard from '../../components/Cards/HorizontalStackCard';
import CategoryTabs from '../../components/Category/CategoryTabs';
import { TabData } from '../../components/Data/TabData';

const { width } = Dimensions.get('window');

const HomeScreenSection4 = () => {
  return (
    <Layout>
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.container}
      >
        <Image
          source={require('../../assets/images/bannerbangle.png')}
          style={styles.banner}
        />
        <CategoryTabs data={TabData} />
        <View style={styles.section}>
          <HorizontalStackCard />
        </View>

        <View style={styles.productWrapper}>
          <View style={styles.header}>
            <Text style={styles.title}>New Arrival</Text>
            <Text style={styles.viewAll}>View All</Text>
          </View>

          <FlatList
            data={ProductData}
            horizontal
            showsHorizontalScrollIndicator={false}
            keyExtractor={(_, index) => index.toString()}
            contentContainerStyle={styles.productList}
            renderItem={({ item }) => <ProductCard {...item} />}
          />
        </View>

        <Image
          source={require('../../assets/images/GoldJewellery.png')}
          style={styles.banner}
        />
      </ScrollView>
    </Layout>
  );
};

export default HomeScreenSection4;const styles = StyleSheet.create({
  container: {
    paddingBottom: width * 0.05,
    backgroundColor: '#fff',
  },

  banner: {
    width: '100%',
    height: width * 0.45, 
    marginBottom: width * 0.04,
  },

  section: {
    marginVertical: width * 0.03,
  },

  productWrapper: {
    marginTop: width * 0.04,
  },

  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: width * 0.04,
    marginBottom: width * 0.02,
  },

  title: {
    fontSize: width * 0.04,
    fontWeight: '600',
    color: '#000',
  },

  viewAll: {
    fontSize: width * 0.032,
    color: '#7B1E23',
  },

  productList: {
    paddingLeft: width * 0.04,
    paddingRight: width * 0.02,
  },
});