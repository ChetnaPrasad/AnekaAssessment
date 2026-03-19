import React, { useState } from 'react';
import {
  View,
  Text,
  FlatList,
  TouchableOpacity,
  StyleSheet,
  Dimensions,
} from 'react-native';

const { width } = Dimensions.get('window');

type Tab = {
  id: string;
  title: string;
};

type Props = {
  data: Tab[];
  onChange?: (item: Tab) => void;
};

const CategoryTabs: React.FC<Props> = ({ data, onChange }) => {
  const [activeId, setActiveId] = useState(data[0]?.id);

  const handlePress = (item: Tab) => {
    setActiveId(item.id);
    onChange?.(item);
  };

  return (
    <View style={styles.container}>
      <FlatList
        data={data}
        horizontal
        showsHorizontalScrollIndicator={false}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.list}
        renderItem={({ item }) => {
          const isActive = item.id === activeId;

          return (
            <TouchableOpacity
              style={[styles.tab, isActive && styles.activeTab]}
              onPress={() => handlePress(item)}
            >
              <Text
                style={[styles.text, isActive && styles.activeText]}
              >
                {item.title}
              </Text>
            </TouchableOpacity>
          );
        }}
      />
    </View>
  );
};

export default CategoryTabs;

const styles = StyleSheet.create({
  container: {
    marginVertical: width * 0.03,
  },

  list: {
    paddingHorizontal: width * 0.04,
  },

  tab: {
    backgroundColor: '#F2F2F2',
    paddingVertical: 8,
    paddingHorizontal: 16,
    borderRadius: 25,
    marginRight: 10,
  },

  activeTab: {
    backgroundColor: '#7B1E23',
  },

  text: {
    fontSize: width * 0.032,
    color: '#333',
  },

  activeText: {
    color: '#fff',
    fontWeight: '500',
  },
});