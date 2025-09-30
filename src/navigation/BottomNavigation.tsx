import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import { Image } from "react-native";

import HomeScreen from "../screens/main_claimant_finder/HomeScreen";
import ReportScreen from "../screens/main_claimant_finder/ReportScreen";
import ActivityScreen from "../screens/main_claimant_finder/ActivityScreen";
import HistoryScreen from "../screens/main_claimant_finder/HistoryScreen";
import ProfileScreen from "../screens/main_claimant_finder/ProfileScreen";

const Tab = createBottomTabNavigator();

export default function MainTabs() {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        headerShown: false,
        tabBarIcon: ({ focused }) => {
          let icon;

          switch (route.name) {
            case "Home":
              icon = focused
                ? require("../../assets/images/homeSelected.png")
                : require("../../assets/images/home.png");
              break;
            case "Report":
              icon = focused
                ? require("../../assets/images/reportSelected.png")
                : require("../../assets/images/report.png");
              break;
            case "Activity":
              icon = focused
                ? require("../../assets/images/activitySelected.png")
                : require("../../assets/images/activity.png");
              break;
            case "History":
              icon = focused
                ? require("../../assets/images/historySelected.png")
                : require("../../assets/images/history.png");
              break;
            case "Profile":
              icon = focused
                ? require("../../assets/images/profileSelected.png")
                : require("../../assets/images/profile.png");
              break;
          }

          return <Image source={icon} style={{ width: 25, height: 25 }} />;
        },
        tabBarLabelStyle: {
          fontSize: 12,
        },
        
        tabBarActiveTintColor: "#1E3A8AC7",
        tabBarInactiveTintColor: "black",
      })}
    >
      <Tab.Screen name="Home" component={HomeScreen} />
      <Tab.Screen name="Report" component={ReportScreen} />
      <Tab.Screen name="Activity" component={ActivityScreen} />
      <Tab.Screen name="History" component={HistoryScreen} />
      <Tab.Screen name="Profile" component={ProfileScreen} />
    </Tab.Navigator>
  );
}