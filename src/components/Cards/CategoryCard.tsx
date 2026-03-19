
import React from 'react';
import {
  Text,
  ImageBackground,
} from 'react-native';
import { CategoryCardStyles } from './CardsStyles/CategoryCardStyle';

type Props = {
  title: string;
  image: any;
};

const CategoryCard = ({ title, image }: Props) => {
  return (
    <ImageBackground
      source={image}
      style={CategoryCardStyles.card}
      imageStyle={CategoryCardStyles.imageStyle}
    >
      <Text style={CategoryCardStyles.text}>{title}</Text>
    </ImageBackground>
  );
};

export default CategoryCard;

