import React from "react";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { NavigationContainer } from "@react-navigation/native";
import { useAuth } from "../context/AuthContext";

import SplashScreen from "../screens/SplashScreen";
import LoginScreen from "../screens/main_claimant_finder/auths//LoginScreen";
import SignUpScreen from "../screens/main_claimant_finder/auths/SignUpScreen";
import MainTabs from "../navigation/BottomNavigation";
import PossibleMatches from "../screens/claimant/PossibleMatches";
import ItemDetails  from "../screens/claimant/ItemDetails";
import OwnerVerification from "../screens/claimant/OwnershipVerification";
import ItemDetailsPercentage from "../screens/claimant/ItemDetailsPercentage";
// import HomeScreen from "../screens//main_claimant_finder/HomeScreen"; 
// import ActivityScreen from "../screens//main_claimant_finder/ActivityScreen";
// import ProfileScreen from "../screens/main_claimant_finder//ProfileScreen";
// import HistoryScreen from "../screens/main_claimant_finder/HistoryScreen";
// import ReportScreen from "../screens//main_claimant_finder/ReportScreen";

export type RootStackParamList = {
  Splash: undefined;
  Login: undefined;
  SignUp: undefined;
  MainTabs: undefined;
  PossibleMatches : undefined;
  ItemDetails: undefined;
  OwnerVerification: undefined;
  ItemDetailsPercentage: undefined;
  // Home: undefined;
  // Report: undefined;
  // History: undefined;
  // Activity: undefined;
  // Profile: undefined;
};

const Stack = createNativeStackNavigator<RootStackParamList>();

function AuthStack() {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen name="Splash" component={SplashScreen} />
      <Stack.Screen name="Login" component={LoginScreen} />
      <Stack.Screen name="SignUp" component={SignUpScreen} />
    </Stack.Navigator>
  );
}

function AppStack() {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      {/* MainTabs contains all screens with bottom navigation */}
      <Stack.Screen name="MainTabs" component={MainTabs} />
      
      {/* Add screens here that should NOT have bottom tabs */}
      {/* <Stack.Screen name="ProcessDetails" component={ProcessDetailsScreen} /> */}
      <Stack.Screen name="PossibleMatches" component={PossibleMatches} />
      <Stack.Screen name="ItemDetails" component={ItemDetails} />
      <Stack.Screen name="OwnerVerification" component={OwnerVerification} />
      <Stack.Screen name="ItemDetailsPercentage" component={ItemDetailsPercentage} />
    </Stack.Navigator>
  );
}

export default function AppNavigator() {
  const { user } = useAuth();

  return (
    <NavigationContainer>
      {!user ? <AuthStack /> : <AppStack />}
    </NavigationContainer>
  );
}
