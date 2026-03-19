import React from 'react';
import {
  View,
  Text,
  ImageBackground,
  FlatList,
  StyleSheet,
  Dimensions,
  TouchableOpacity,
} from 'react-native';

const { width } = Dimensions.get('window');

type Item = {
  id: string;
  title: string;
  image: any;
};

type Props = {
  data: Item[];
  onPress?: (item: Item) => void;
};

const CategoryGrid: React.FC<Props> = ({ data, onPress }) => {
  return (
    <FlatList
      data={data}
      numColumns={3}
      keyExtractor={(item) => item.id}
      contentContainerStyle={styles.container}
      renderItem={({ item }) => (
        <TouchableOpacity
          style={styles.card}
          onPress={() => onPress?.(item)}
        >
          <ImageBackground
            source={item.image}
            style={styles.image}
          >
            <View style={styles.overlay}>
              <Text style={styles.title}>{item.title}</Text>
            </View>
          </ImageBackground>
        </TouchableOpacity>
      )}
    />
  );
};

export default CategoryGrid;

const CARD_SIZE = width / 3 - 12;

const styles = StyleSheet.create({
  container: {
    padding: 6,
  },

  card: {
    width: CARD_SIZE,
    height: CARD_SIZE,
    margin: 6,
    borderRadius: 0,
    overflow: 'hidden',
  },

  image: {
    flex: 1,
    justifyContent: 'flex-end',
  },

  overlay: {
    paddingVertical: 4,
    paddingHorizontal: 6,
  },

  title: {
    fontSize: width * 0.03,
    color: '#000',
  },
});