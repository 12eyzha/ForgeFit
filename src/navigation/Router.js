import React from "react";
import { createStackNavigator } from "@react-navigation/stack";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import { Ionicons } from "@expo/vector-icons";

import Home from "../screens/Home";
import Discover from "../screens/Discover";
import Profile from "../screens/Profile";
import BlogDetail from "../screens/BlogDetail";
import AddWorkout from "../screens/AddWorkout";
// AUTH SCREENS
import Login from "../screens/Login";
import Register from "../screens/Register";

const Stack = createStackNavigator();
const Tab = createBottomTabNavigator();

function MainApp() {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        headerShown: false,
        tabBarIcon: ({ color, size }) => {
          let iconName;

          if (route.name === "Home") {
            iconName = "home";
          } else if (route.name === "Discover") {
            iconName = "search";
          } else if (route.name === "Profile") {
            iconName = "person";
          }

          return (
            <Ionicons
              name={iconName}
              size={size}
              color={color}
            />
          );
        },
      })}
    >
      <Tab.Screen name="Home" component={Home} />
      <Tab.Screen name="Discover" component={Discover} />
      <Tab.Screen name="Profile" component={Profile} />
    </Tab.Navigator>
  );
}

export default function Router() {
  return (
    <Stack.Navigator
      initialRouteName="Login"
      screenOptions={{ headerShown: false }}
    >
      {/* AUTH */}
      <Stack.Screen name="Login" component={Login} />
      <Stack.Screen name="Register" component={Register} />

      {/* MAIN APP */}
      <Stack.Screen name="MainApp" component={MainApp} />

      {/* DETAIL */}
      <Stack.Screen
        name="BlogDetail"
        component={BlogDetail}
      />
        <Stack.Screen
        name="AddWorkout"
         component={AddWorkout}
      />
    </Stack.Navigator>
  );
}