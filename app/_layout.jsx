import "./global.css";
import {  Stack } from "expo-router";
import { StatusBar } from "react-native";
export default function App() {
  return (
    <>
      <StatusBar hidden={true} />

      <Stack>
        <Stack.Screen
          name="(tabs)"
          options={{headerShown:false}}
        />
        <Stack.Screen
          name="movie/[id]"
          options={{headerShown:false}}
        />
      </Stack>
    </>
  );
}
