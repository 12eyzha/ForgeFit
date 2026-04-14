import { useState } from "react";
import { View, TouchableOpacity, Text, StyleSheet } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { colors } from "./assets/theme";

import Home from "./src/screens/Home";
import Discover from "./src/screens/Discover";
import Profile from "./src/screens/Profile";

export default function App() {
  const [screen, setScreen] = useState("home");

  const renderScreen = () => {
    switch (screen) {
      case "discover":
        return <Discover />;
      case "profile":
        return <Profile />;
      default:
        return <Home />;
    }
  };

  return (
    <SafeAreaView style={{ flex: 1 }}>
      
      {/* SCREEN */}
      <View style={{ flex: 1 }}>{renderScreen()}</View>

      {/* NAVBAR */}
      <View style={styles.navbar}>
        <TouchableOpacity onPress={() => setScreen("home")}>
          <Text style={styles.nav}>Home</Text>
        </TouchableOpacity>

        <TouchableOpacity onPress={() => setScreen("discover")}>
          <Text style={styles.nav}>Discover</Text>
        </TouchableOpacity>

        <TouchableOpacity onPress={() => setScreen("profile")}>
          <Text style={styles.nav}>Profile</Text>
        </TouchableOpacity>
      </View>

    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  navbar: {
    flexDirection: "row",
    justifyContent: "space-around",
    padding: 15,
    backgroundColor: colors.grey(0.1),
  },
  nav: {
    fontWeight: "bold",
  },
});