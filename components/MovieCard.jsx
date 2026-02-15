import React from "react";
import { Image } from "expo-image";
import { Text, TouchableOpacity, View } from "react-native";
import { Link } from "expo-router";
// import {images} from '@/assets/constants'

const GENRE_MAP = {
  28: "Action",
  12: "Adventure",
  16: "Animation",
  35: "Comedy",
  80: "Crime",
  99: "Documentary",
  18: "Drama",
  10751: "Family",
  14: "Fantasy",
  36: "History",
  27: "Horror",
  10402: "Music",
  9648: "Mystery",
  10749: "Romance",
  878: "Sci-Fi",
  10770: "TV Movie",
  53: "Thriller",
  10752: "War",
  37: "Western"
};
const MovieCard = ({ item: { id=1,title, genre_ids, poster_path, vote_average },isTrending=false }) => {
  return (
    <Link href={`/movie/${id}`} className="w-[31%]" style={{width:"31%"}} asChild>
    <TouchableOpacity >

    <View className="mb-8   border border-black " >
      <Image
        // Check if poster_path exists before rendering
        source={{ uri: `https://image.tmdb.org/t/p/w500${poster_path}` }}
        contentFit="cover"
        
        style={{ width: "100%", height: 250 }}
        className=" w-full h-52 rounded-lg" // Added background color to see placeholder
        />
      <Text
        className="text-neutral-100 font-semibold text-sm mt-1 mb-2"
        numberOfLines={1}
        >
        {title}
      </Text>

      {!isTrending &&
      <View>

      <View className="flex-row items-center gap-x-2 mt-1">
        <Image
          source={require("@/assets/icons/star.png")}
          className="w-4 h-4" // Dimensions only
          style={{ width: 10, height: 10 }}
          />
        <Text className="text-neutral-100 font-bold">
          {(vote_average/2)?.toFixed(1)}
        </Text>
      </View>
      <View className="mt-1">
        <Text className="text-neutral-400 flex justify-center items-center text-xs">
          Movie  •  {GENRE_MAP[genre_ids[0]]}
        </Text>
      </View>
          </View>
      }
    </View>
          </TouchableOpacity>
          </Link>
  );
};

export default MovieCard;
