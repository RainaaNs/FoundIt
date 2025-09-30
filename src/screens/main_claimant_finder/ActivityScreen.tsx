import React, { useState } from "react";
import { View, Text,  Image, Pressable } from "react-native";
import { Screen } from "../Screen";
import { Layout } from "../Layout";
import { useNavigation } from "@react-navigation/native";


import { NativeStackNavigationProp } from "@react-navigation/native-stack";
import { RootStackParamList } from "../../navigation/AppNavigator";

type NavigationProp = NativeStackNavigationProp<RootStackParamList>;


export default function ActivityScreen() {
  const navigation = useNavigation();
  
  return (
    <Screen>
    <Layout resetScrollOnFocus={true}>
      <View className="m-[4%]">

        <View className="mb-6">
          <Text className="text-black text-[24px] font-semibold mb-1">
            Ongoing Activity
          </Text>
          <Text className="text-gray-800 text-[16px]">
            We saved your progress for you, pick up right where you left off!
          </Text>
        </View>

        
        <View className="mt-[5%]">
          {/* EMPTY illustration  */}
          <View className="flex flex-col items-center justify-center py-[9%]">
            <View className="mb-6 ">
              <Image source={require("../../../assets/images/noActivityIllustration.png")} className="w-[130px] h-[130px]" resizeMode='contain'/>
            </View>
          
            <Text className="text-black text-[20px] font-semibold mb-[1%]">No activity yet!</Text>
            <Text className="text-gray-500 text-[14px] text-center w-[80%]">Start exploring and your activity will appear here.</Text>
            <Pressable
              onPress={() => navigation.navigate("Report" as never)}
              className="w-full bg-primaryBlue p-[7%] rounded-full flex flex-row items-center justify-center gap-[2%] my-[5%]"
            >
              <Text className="text-white text-center font-semibold text-[16px]">
                Report Item
              </Text>
            </Pressable>
          </View>
           {/* Continue PROGRESS BUTTON */}
           {/* 
           
           */}

        </View>

      </View>
    </Layout>
    </Screen>
  );
}
