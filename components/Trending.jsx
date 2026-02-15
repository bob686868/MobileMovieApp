import React from 'react';
import { View, Text } from 'react-native';
import MovieCard from './MovieCard';

const Trending = ({ data }) => {
  return (
    <View>
      <Text className="text-neutral-100 font-semibold text-3xl mb-2" style={{ fontSize: 20 }}>
        Trending movies
      </Text>
      {/* We use a View with flexWrap to mimic the grid look 
         without using a nested FlatList 
      */}
      <View style={{ flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between' }}>
        {data?.slice(0, 6).map((item) => (
          <MovieCard key={item.id} item={item} isTrending={true} />
        ))}
      </View>
    </View>
  );
};

export default Trending;