import { useFonts } from "expo-font";
import { Stack } from "expo-router";

import {
    PlayfairDisplay_400Regular,
    PlayfairDisplay_500Medium,
    PlayfairDisplay_700Bold,
} from "@expo-google-fonts/playfair-display";
import React from "react";

export default function Layout() {

  const [loaded] = useFonts({
    "PlayfairDisplay-Regular": PlayfairDisplay_400Regular,
    "PlayfairDisplay-Medium": PlayfairDisplay_500Medium,
    "PlayfairDisplay-Bold": PlayfairDisplay_700Bold,
});
  if (!loaded) {
    return null;
  }

  return <Stack screenOptions={{ headerShown: false }} />;
}