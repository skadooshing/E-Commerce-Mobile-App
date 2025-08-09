const Stack = createNativeStackNavigator();
import * as React from "react";
import { NavigationContainer } from "@react-navigation/native";
import { useFonts } from "expo-font";
import LOGIN from "./screens/LOGIN";
import Home from "./screens/Home";
import ForSpeakers from "./screens/ForSpeakers";
import ForCards from "./screens/ForCards";
import StPage from "./screens/StPage";
import LOGIN1 from "./screens/LOGIN1";
import Speakers from "./screens/Speakers";
import Card from "./screens/Card";
import Cards from "./screens/Cards";
import Cards1 from "./screens/Cards1";
import Team from "./screens/Team";
import Speakers1 from "./screens/Speakers1";
import Speakers2 from "./screens/Speakers2";
import NdPage from "./screens/NdPage";
import RdPage from "./screens/RdPage";
import Input1 from "./screens/Input1";
import ThemeDarkNotchTrueCallI from "./components/ThemeDarkNotchTrueCallI";
import DarkModeFalse from "./components/DarkModeFalse";

import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { View, Text, Pressable, TouchableOpacity } from "react-native";

const App = () => {
  const [hideSplashScreen, setHideSplashScreen] = React.useState(true);

  const [fontsLoaded, error] = useFonts({
    "Montserrat-Regular": require("./assets/fonts/Montserrat-Regular.ttf"),
    "Montserrat-Medium": require("./assets/fonts/Montserrat-Medium.ttf"),
    "Montserrat-SemiBold": require("./assets/fonts/Montserrat-SemiBold.ttf"),
    "Poppins-Regular": require("./assets/fonts/Poppins-Regular.ttf"),
    "Poppins-Medium": require("./assets/fonts/Poppins-Medium.ttf"),
    "Poppins-SemiBold": require("./assets/fonts/Poppins-SemiBold.ttf"),
    "OpenSans-ExtraBold": require("./assets/fonts/OpenSans-ExtraBold.ttf"),
  });

  if (!fontsLoaded && !error) {
    return null;
  }

  return (
    <>
      <NavigationContainer>
        {hideSplashScreen ? (
          <Stack.Navigator screenOptions={{ headerShown: false }}>
            <Stack.Screen
              name="LOGIN"
              component={LOGIN}
              options={{ headerShown: false }}
            />
            <Stack.Screen
              name="Home"
              component={Home}
              options={{ headerShown: false }}
            />
            <Stack.Screen
              name="ForSpeakers"
              component={ForSpeakers}
              options={{ headerShown: false }}
            />
            <Stack.Screen
              name="ForCards"
              component={ForCards}
              options={{ headerShown: false }}
            />
            <Stack.Screen
              name="StPage"
              component={StPage}
              options={{ headerShown: false }}
            />
            <Stack.Screen
              name="LOGIN1"
              component={LOGIN1}
              options={{ headerShown: false }}
            />
            <Stack.Screen
              name="Speakers"
              component={Speakers}
              options={{ headerShown: false }}
            />
            <Stack.Screen
              name="Card"
              component={Card}
              options={{ headerShown: false }}
            />
            <Stack.Screen
              name="Cards1"
              component={Cards}
              options={{ headerShown: false }}
            />
            <Stack.Screen
              name="Cards11"
              component={Cards1}
              options={{ headerShown: false }}
            />
            <Stack.Screen
              name="Team"
              component={Team}
              options={{ headerShown: false }}
            />
            <Stack.Screen
              name="Speakers1"
              component={Speakers1}
              options={{ headerShown: false }}
            />
            <Stack.Screen
              name="Speakers2"
              component={Speakers2}
              options={{ headerShown: false }}
            />
            <Stack.Screen
              name="NdPage"
              component={NdPage}
              options={{ headerShown: false }}
            />
            <Stack.Screen
              name="RdPage"
              component={RdPage}
              options={{ headerShown: false }}
            />
            <Stack.Screen
              name="Input1"
              component={Input1}
              options={{ headerShown: false }}
            />
          </Stack.Navigator>
        ) : null}
      </NavigationContainer>
    </>
  );
};
export default App;
