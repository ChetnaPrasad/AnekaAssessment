
import React from 'react';
import { View, Text, Image, TouchableOpacity } from 'react-native';
import { ProductCardStyles } from './CardsStyles/ProductCardStyle';

type Props = {
  title: string;
  price: string;
  oldPrice: string;
  image: any;
};

const ProductCard = ({ title, price, oldPrice, image }: Props) => {
  return (
    <View style={ProductCardStyles.card}>
      <View style={ProductCardStyles.imageContainer}>
        <Image source={image} style={ProductCardStyles.image} />
        <View style={ProductCardStyles.rating}>
          <Text style={ProductCardStyles.ratingText}>⭐ 4.2</Text>
        </View>
        <TouchableOpacity style={ProductCardStyles.heart}>
          <Image
            source={require('../../assets/images/heart.png')}
            style={ProductCardStyles.icon}
          />
        </TouchableOpacity>
      </View>
      <Text style={ProductCardStyles.title} numberOfLines={1}>
        {title}
      </Text>
      <View style={ProductCardStyles.priceRow}>
        <View style={ProductCardStyles.priceContainer}>
          <Text style={ProductCardStyles.price}>{price}</Text>
          <Text style={ProductCardStyles.oldPrice}>{oldPrice}</Text>
        </View>
        <TouchableOpacity style={ProductCardStyles.cartBtn}>
          <Image
            source={require('../../assets/images/bag-2.png')}
            style={ProductCardStyles.cartIcon}
          />
        </TouchableOpacity>
      </View>
    </View>
  );
};

export default ProductCard;
