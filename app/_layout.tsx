import { Stack } from "expo-router";
import React from "react";

export default function RootLayout() {
  return (
  <Stack>
    <Stack.Screen name="(tabs)" options={{ headerShown: false }}/>
    <Stack.Screen name="admin/login" options={{ title:'Área do Admin'}}/>
  </Stack>
  );
}
