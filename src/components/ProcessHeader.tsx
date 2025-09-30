import React from "react";
import { View, Text, Pressable, Image } from "react-native";
import { useNavigation } from "@react-navigation/native";

interface ProcessHeaderProps {
  title: string;
  showBack?: boolean;
  showClose?: boolean;
  onBackPress?: () => void;
  onClosePress?: () => void;
}

export default function ProcessHeader({
  title,
  showBack = true,
  showClose = false,
  onBackPress,
  onClosePress,
}: ProcessHeaderProps) {
  const navigation = useNavigation();

  const handleBack = () => {
    if (onBackPress) {
      onBackPress();
    } else {
      navigation.goBack();
    }
  };

  const handleClose = () => {
    if (onClosePress) {
      onClosePress();
    } else {
      navigation.navigate("MainTabs" as never);
    }
  };

  return (
    <View className="flex-row items-center justify-between p-4 bg-white border-b border-gray-200">
      {showBack ? (
        <Pressable onPress={handleBack} className="w-10 h-10 items-center justify-center">
          <Image source={require("../../assets/images/back.png")} className="w-10 h-10" />
        </Pressable>
      ) : (
        <View className="w-10 h-10" />
      )}

      <Text className="text-[22px] font-bold">{title}</Text>

      {showClose ? (
        <Pressable onPress={handleClose} className="w-10 h-10 items-center justify-center">
          <Image source={require("../../assets/images/close.png")} className="w-10 h-10" />
        </Pressable>
      ) : (
        <View className="w-10 h-10" />
      )}
    </View>
  );
}