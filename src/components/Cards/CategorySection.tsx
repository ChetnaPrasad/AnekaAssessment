
import React from 'react';
import { View, Text} from 'react-native';
import CategoryCard from './CategoryCard';
import { CategorySectionStyles } from './CardsStyles/CategorySectionStyle';


const categories = [
  { title: 'Jewellery set', image: require('../../assets/images/jwellary.png') },
  { title: 'Rings', image: require('../../assets/images/ring.png') },
  { title: 'Bracelet', image: require('../../assets/images/bangle.png') },
  { title: 'Mangalsutra', image: require('../../assets/images/Manglesutr.png') },
  { title: 'Earrings', image: require('../../assets/images/earning.png') },
  { title: 'Pendants', image: require('../../assets/images/locaket.png') },
];

const CategorySection = () => {
  return (
    <View style={CategorySectionStyles.container}>
      <View style={CategorySectionStyles.header}>
        <Text style={CategorySectionStyles.title}>Shop by Category</Text>
        <Text style={CategorySectionStyles.viewAll}>View All</Text>
      </View>
      <View style={CategorySectionStyles.grid}>
        {categories.map((item, index) => (
          <CategoryCard
            key={index}
            title={item.title}
            image={item.image}
          />
        ))}
      </View>

    </View>
  );
};

export default CategorySection;

