import { Link, useLocalSearchParams } from "expo-router";
import { useEffect} from "react";
import { Text, View, Image, ActivityIndicator, ImageBackground, ScrollView, TouchableOpacity } from "react-native";
import { useFetch } from "../../hooks/useFetch";
import { images } from "@/constants/images";
import { icons } from "@/constants/icons";
import { getMovie } from "@/hooks/lib.js";

const Movie = () => {
  const { id } = useLocalSearchParams();
  const [data, loading, error, fetch, setData] = useFetch({
    fetcherFunction: getMovie,
    autoFetch: false,
  });
  useEffect(() => {
    if (!id) return;
    const callback = async () => {
      fetch(id);
    };
    callback();
  }, []);
  console.log(JSON.stringify(data, null, 2));
  if (!data || loading) {
    return (
      <ActivityIndicator
        size="large"
        color="#fff"
        style={{ flex: 1, backgroundColor: "#000" }}
      />
    );
  }
  return (
    <ScrollView className="bg-[#030323] h-screen px-4">
      <Image
        source={images.bg}
        className="w-full h-18 absolute top-0  "
        width={600}
        height={600}
        absolute
      />
      <Image
        source={{ uri: `https://image.tmdb.org/t/p/w500${data.poster_path}` }}
        className="w-full h-80"
      />
      <View className="">
        <Text className="text-white font-bold mt-2 text-2xl">
          {data?.title}
        </Text>
        <Text className="mt-2 text-neutral-400 flex flex-row justify-between">
          {data?.release_date?.split("-")[0] + ""} •
          {" " + data?.genres?.[0].name || "no genre"} •
          {" " +
            Math.floor(data?.runtime / 60) +
            " hr " +
            (data?.runtime % 60) +
            " mins"}
        </Text>
        <View className="bg-purple-500/40 mt-7 rounded-lg p-2 w-[30%] flex flex-row items-center justify-center">
          <Image source={icons.star} className="w-4 h-4" />
          <Text className="text-neutral-100">
            {data?.vote_average?.toFixed(1)}
          </Text>
          <Text className="text-neutral-400">/10({data?.vote_count})</Text>
        </View>
        <Text className="text-neutral-400 mt-5 mb-2">Overview</Text>
        <Text className="text-neutral-100 text-md leading-relaxed">
          {data?.overview}
        </Text>

        <View className="flex flex-row flex-wrap">
          <Text className="text-neutral-400 mt-5 w-[70%] inline-block">
            Release date
          </Text>
          <Text className="text-neutral-400 mt-5 w-[30%] inline-block">
            Status
          </Text>
          <Text className="text-neutral-100 mt-5 w-[70%] inline-block">
            {data?.release_date ? 
            new Date(data.release_date + 'T00:00:00').toLocaleDateString('en-US', {
              month: 'long',
              day: 'numeric',
              year: 'numeric'
            }) : "Unknown Date"
          }
          </Text>
          <Text className="text-neutral-100 mt-5 w-[30%] inline-block">
            {data?.status}
          </Text>
        </View>

        <Text className="text-neutral-400 mt-7 mb-3">Genres</Text>
        <View className="flex flex-row gap-x-2 mb-4">
          {data?.genres?.map((genre)=>(
            <Text key={genre.id} className="rouned-lg bg-purple-500/40 p-2 text-neutral-100">
              {genre.name}
            </Text>
          ))}
        </View>
        <Text className="text-neutral-400 mb-2">Countries</Text>
        <Text className="text-neutral-100 leading-relaxed mb-6">{data?.production_countries?.map((entry)=>entry.name).join(' • ')}</Text>
      </View>
      <View className="flex flex-row flex-wrap gap-y-2 mb-2">
        <Text className="text-neutral-400  w-[35%]">Budget</Text>
        <Text className="text-neutral-400 w-[35%]">Revenue</Text>
        <Text className="text-neutral-100 w-[35%]">${data.budget}</Text>
        <Text className="text-neutral-100 w-[35%]">${data.revenue}</Text>
      </View>
      <Text className="mt-5 text-neutral-400">
          Tagline
      </Text>
      <Text className="mt-2 text-neutral-100 mb-6">
          {data?.tagline}
      </Text>
        <Text className="text-neutral-400 mb-2">Production Countries</Text>
        <Text className="text-neutral-100 leading-relaxed">{data?.production_companies?.map((entry)=>entry.name).join(' • ')}</Text>

        <ImageBackground source={images.highlight} className='rounded-md  py-4 mx-auto mt-4 w-full flex mb-14 justify-center items-center'>
          <Link href="/" className="flex flex-row items-center" asChild>
          <TouchableOpacity activeOpacity={0.9}>

            <Text>
              Visit Homepage
              </Text>
            <Image source={icons.arrow} className="w-4 h-4  "/>
          </TouchableOpacity>
          </Link>
        </ImageBackground>
    </ScrollView>
  );
};

export default Movie;
