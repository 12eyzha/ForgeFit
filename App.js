import { NavigationContainer } from "@react-navigation/native";
import { SafeAreaProvider } from "react-native-safe-area-context";
import Router from "./src/navigation/Router";

import { useFonts } from "expo-font";
import { Ionicons } from "@expo/vector-icons";

export default function App() {
  const [loaded] = useFonts({
    ...Ionicons.font,
  });

  // tunggu font icon selesai dimuat
  if (!loaded) return null;

  return (
    <SafeAreaProvider>
      <NavigationContainer>
        {/* Router akan langsung membuka Login
            karena initialRouteName="Login" */}
        <Router />
      </NavigationContainer>
    </SafeAreaProvider>
  );
}