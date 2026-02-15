import React, { useEffect, useState } from 'react'
import { View,Image,TextInput } from 'react-native'
import {icons} from '@/constants/icons'
import { useRouter } from 'expo-router'

const Searchbar = ({term,onChange,onPress}) => {
  const router=useRouter()
  const handleSearchSubmit=()=>{
    if(term.trim()){
      router.push({
        pathname:"/Search",
        params:{query:term}
      })
    }
  }
  return (
 <View className="flex-row items-center bg-dark-200  rounded-md px-3 mx-4 mb-3">
        <Image
          source={icons.search}
          className="w-5 h-5"
          style={{ tintColor: "white" }} // Makes the icon white
        />
        <TextInput
        value={term}
        onChangeText={(text)=>{onChange(text)}}
          className="flex-1 text-white  h-12 ml-2"
          returnKeyType='search'
          placeholder="Search for a movie"
          placeholderTextColor="#eeeeee"
          onSubmitEditing={handleSearchSubmit}
        />
      </View>
  )
}

export default Searchbar
