import { Redirect, Stack } from "expo-router";
import { GestureHandlerRootView } from "react-native-gesture-handler";
import { StatusBar } from "expo-status-bar";
import * as splashScreen from "expo-splash-screen";


splashScreen.preventAutoHideAsync();

function AuthGuard(){
  const {isSignedIn} = {isSignedIn: true}
  
  if (!isSignedIn) {
    return <Redirect href ="/(auth)" />;
  }
  else {
    return <Redirect href ="/(tabs)" />;
  }
}

export default function RootLayout() {
  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
    <AuthGuard />

      <Stack screenOptions={{ headerShown: false }} >
      <Stack.Screen name="(auth)" />
      <Stack.Screen name="(tabs)" />
      <Stack.Screen name="chat/[id]"  options ={{animation: "slide_from_right"}}/>     
      </Stack>
      <StatusBar style="dark" />
    </GestureHandlerRootView>
  );
}
