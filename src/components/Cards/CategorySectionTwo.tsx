import React from 'react';
import {
  View,
  Text,
  Image,
  FlatList,
  TouchableOpacity
} from 'react-native';
import { CategorySectionTwoStyle } from './CardsStyles/CategorySectionTwoStyle';

type CategoryItem = {
  id: string;
  title: string;
  image: any;
};

type Props = {
  data: CategoryItem[];
  onPress?: (item: CategoryItem) => void;
};

const CategorySectionTwo: React.FC<Props> = ({ data, onPress }) => {
  return (
    <View style={CategorySectionTwoStyle.container}>
      <FlatList
        data={data}
        horizontal
        showsHorizontalScrollIndicator={false}
        keyExtractor={(item) => item.id}
        contentContainerStyle={CategorySectionTwoStyle.listContainer}
        renderItem={({ item }) => (
          <TouchableOpacity
            style={CategorySectionTwoStyle.itemContainer}
            onPress={() => onPress?.(item)}
          >
            <View style={CategorySectionTwoStyle.imageWrapper}>
              <Image source={item.image} style={CategorySectionTwoStyle.image} />
            </View>
            <Text style={CategorySectionTwoStyle.title}>{item.title}</Text>
          </TouchableOpacity>
        )}
      />

      <Image
        source={require('../../assets/images/Banner2.png')}
        style={CategorySectionTwoStyle.sectionImage}
      />
    </View>
  );
};

export default CategorySectionTwo;

