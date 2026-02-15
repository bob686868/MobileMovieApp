import { View, Text, Image, FlatList, ActivityIndicator } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useEffect, useState } from "react";
import { getMovies, getTrendingMovies,handleSearch } from "@/hooks/lib";
import { icons } from "@/constants/icons";
import { images } from "@/constants/images";
import { useFetch } from "../../hooks/useFetch";
import MovieCard from "@/components/MovieCard";
import Searchbar from "../../components/Searchbar";
import Trending from "../../components/Trending";
export default function HomeScreen() {
  const [term, setTerm] = useState("");
  const [data, isLoading, error, fetch] = useFetch({
    autoFetch: false,
    fetcherFunction: (q)=>getMovies(q),
  });
  const [trendingData, isTrendingDataLoading, errorTrending, fetchTrending] = useFetch({
    autoFetch: false,
    fetcherFunction: ()=>getTrendingMovies(),
  });
  useEffect(() => {

    const id = setTimeout(async() => {
        fetch(term)
        if(term){
          console.log('updating... ')
          handleSearch(data[0],term)
        }
      }, 500);
    return () => clearTimeout(id);
  }, [term]);
  useEffect(()=>{
    fetchTrending()
  },[])
  if(isLoading)
    return (
    <SafeAreaView className="flex-1 bg-[#030323] items-center justify-center">
      <ActivityIndicator size="large" color="#FFD700"/>
    </SafeAreaView>
)
  return (
    <SafeAreaView className="bg-[#030323] px-2">
      <Image
        source={images.bg}
        className="w-full h-18 absolute top-0  "
        width={600}
        height={600}
        absolute
      />
      <Image
        source={icons.logo}
        className="mx-auto w-5 h-5"
        style={{ width: 30, height: 30 }}
      />
      <Searchbar term={term} onChange={setTerm} />
      <FlatList
        ListHeaderComponent={
          <View className="px-2">
         
          
          
          <Trending data={trendingData} />

          <Text className="text-neutral-100 font-semibold text-3xl mb-2 mt-6" style={{ fontSize: 20 }}>
            Latest movies
          </Text>
        </View>
        }
        data={data}
        numColumns={3}
        columnWrapperStyle={{ justifyContent: "space-between", gap: 7 }}
        renderItem={({ item }) => {
          return <MovieCard item={item} />;
        }}
        keyExtractor={(m) => m.id + " "}
      ></FlatList>
    </SafeAreaView>
  );
}
