// src/screens/main_claimant_finder/PossibleMatchesScreen.tsx
import React, { useState } from "react";
import { Text, View, Pressable, ActivityIndicator, Image } from "react-native";
import { Screen } from "../Screen";
import ProcessHeader from "../../components/ProcessHeader";
import { MoreVertical } from "lucide-react-native";

import { useNavigation } from "@react-navigation/native";
import { NativeStackNavigationProp } from "@react-navigation/native-stack";
import { RootStackParamList } from "../../navigation/AppNavigator";

type NavigationProp = NativeStackNavigationProp<RootStackParamList>;

// Mock data
const matchesData = [
  {
    id: 1,
    image: "https://images.unsplash.com/photo-1545166021-6a4b67441f38?w=200",
    title: "Brown bag, Annex Hall",
    description: "On the third floor, Saturday 29th, abando...",
    date: "08/06/2025",
  },
  {
    id: 2,
    image: "https://images.unsplash.com/photo-1545166021-6a4b67441f38?w=200",
    title: "Wallet near cafeteria",
    description: "Black leather wallet spotted outside café...",
    date: "08/06/2025",
  },
];

// Reusable item card
interface MatchItemProps {
  image: string;
  title: string;
  description: string;
  date: string;
  onItemPress: () => void;
  onMenuPress: () => void;
}

function MatchItem({
  image,
  title,
  description,
  date,
  onItemPress,
  onMenuPress,
}: MatchItemProps) {
  
  return (
    <Pressable
      onPress={onItemPress}
      className="flex-row items-center gap-3 p-4 bg-white border-b border-gray-200"
    >
      {/* Item Image */}
      <Image
        source={{ uri: image }}
        className="w-12 h-12 rounded-full bg-gray-200"
      />

      {/* Title + Description */}
      <View className="flex-1">
        <Text className="text-black font-medium text-[16px]">{title}</Text>
        <Text className="text-gray-500 text-[14px]" numberOfLines={1}>
          {description}
        </Text>
      </View>

      {/* Date + Menu */}
      <View className="items-center">
        <Text className="text-xs text-gray-500 mb-1">{date}</Text>
        <Pressable
          onPress={(e) => {
            e.stopPropagation();
            onMenuPress();
          }}
          className="w-8 h-8 items-center justify-center rounded-full"
        >
          <MoreVertical size={20} color="#4B5563" />
        </Pressable>
      </View>
    </Pressable>
  );
}

export default function PossibleMatches() {
  const [loading, setLoading] = useState(false);

  const navigation = useNavigation<NavigationProp>();
  

  const handleItemPress = (id: number) => {
    console.log("Item Pressed:", id);

    // Show loading spinner, then navigate
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      // navigation.navigate("MatchDetails", { id })
       navigation.navigate("ItemDetails");
    }, 2000);
  };

  const handleMenuPress = (id: number) => {
    console.log("Menu Pressed:", id);
  };

  return (
    <Screen>
      {/* Reusable Header */}
      <ProcessHeader 
        title="Possible Matches" 
        showBack={true}
        showClose={true}
      />

      {/* Content */}
      <View className="flex-1 bg-gray-50">
        <View className="p-4">
          <Text className="text-gray-600 text-[16px] mb-4">
            Based on your description, here are items that may belong to you.
            Select one to view more details.
          </Text>
        </View>

        {loading ? (
          <View className="flex-1 items-center justify-center">
            <ActivityIndicator size="large" color="#2563EB" />
            <Text className="mt-2 text-gray-700">Loading match details...</Text>
          </View>
        ) : (
          <View className="bg-white">
            {matchesData.map((match) => (
              <MatchItem
                key={match.id}
                image={match.image}
                title={match.title}
                description={match.description}
                date={match.date}
                onItemPress={() => handleItemPress(match.id)}
                onMenuPress={() => handleMenuPress(match.id)}
              />
            ))}
          </View>
        )}
      </View>
    </Screen>
  );
}