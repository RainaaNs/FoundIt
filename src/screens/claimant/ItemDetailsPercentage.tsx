import { MoreVertical } from "lucide-react-native";
import React, { useState } from "react";
import { View, Text, TouchableOpacity, Image, ScrollView, Pressable } from "react-native";

import { RootStackParamList } from "../../navigation/AppNavigator";
import { NativeStackScreenProps } from "@react-navigation/native-stack";
import { Screen } from "../Screen";
import ProcessHeader from "../../components/ProcessHeader";
import { StaticCircularProgress } from "../../components/claimant/StaticCircularProgress";

type ItemDetailsPercentageProps = NativeStackScreenProps<RootStackParamList, "ItemDetailsPercentage">;




export default function ItemDetailsPercentage({navigation}: ItemDetailsPercentageProps) {
  const [showFullDescription, setShowFullDescription] = useState(false);
  

  const description =
    "Based on your description, here are items that may belong to you. Select one to view more details. Based on your description, here are items that may belong to you. Select one to...";


  return (
    <Screen>
        <ProcessHeader 
            title="Item Details" 
            showBack={true}
            showClose={true}
        />
        <ScrollView className="px-4 pt-6 pb-6 flex-1">
            {/* Item Image */}
            <View className="w-full bg-gray-100 rounded-3xl overflow-hidden mb-6">
            <Image source={require("../../../assets/images/bag.png")}
                className="w-full h-[300px]"
                resizeMode="cover"
            />
            </View>

            {/* Item Title */}
            <View className="flex-row items-center justify-between ">
                <Text className="text-gray-900 text-[22px] font-semibold mb-4">
                Brown bag, Annex Hall
                </Text>
                <TouchableOpacity className="p-[1%] rounded">
                    <StaticCircularProgress percentage={92} />
                </TouchableOpacity>
            </View>

            {/* Item Details Section */}
            <View className="mb-6">
                <Text className="text-gray-900 text-[18px] font-medium mb-[2%]">
                    Item Details
                </Text>

                <Text className="text-gray-600 text-[16px]">
                    {showFullDescription
                    ? description
                    : description.slice(0, 120) + "..."}
                    {!showFullDescription && (
                    <Text
                        className="text-transparentBlue"
                        onPress={() => setShowFullDescription(true)}
                    >
                        {" "}
                        Read More
                    </Text>
                    )}
                </Text>
            </View>

            {/* Location and Date Info */}
            <View className="gap-y-[8%] mb-6">
            <View className="flex flex-row gap-x-[2%] items-center">
                <Text className="text-gray-900 font-medium text-[18px]">Location Found: </Text>
                <Text className="text-gray-600 text-[16px] text-wrap">Annex Hall, East Wing</Text>
            </View>
            <View className="flex flex-row gap-x-[2%] items-center">
                <Text className="text-gray-900 font-medium text-[18px]">Date/Time Found: </Text>
                <Text className="text-gray-600 text-[16px] text-wrap">29/09/2025, 14:00</Text>
            </View>
            </View>

            {/* Verify Ownership Button */}
            <View className="">
                <Pressable
                // onPress={() => navigation.navigate("Checkout")}
                className="w-full bg-primaryBlue p-[7%] rounded-full flex flex-row items-center justify-center gap-[2%] mb-[20%]"
                >
                <Text className="text-white text-center font-semibold text-[16px]">
                    Proceed to Checkout
                </Text>
                </Pressable>
            </View>
        </ScrollView>
    </Screen>
  );
}
