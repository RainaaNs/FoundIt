import React from 'react';
import { Text, View, Pressable, Image } from 'react-native';
import {  Flame, Star, Trophy, Edit2 } from 'lucide-react-native'; 
import { Screen } from '../Screen';
import { Layout } from '../Layout';

const ProfileScreen = () => {
  return (
    <Screen>
      <Layout resetScrollOnFocus={true}>
        <View className="my-[1%] mx-[1%]">

          {/* Profile Hero Section */}
          <View className="px-4 pt-2">
            {/* Large Profile Image */}
            <View className="w-full bg-gray-200 rounded-2xl items-center justify-center py-7 mb-6">
              <View className=''>
                <Image source={require("../../../assets/images/photoPlaceholder.png")}  className="w-[150px] h-[150px]" resizeMode='contain'/>
              </View>
            </View>

            {/* Profile Info */}
            <View className="flex-row items-center justify-between mb-2">
              <View>
                <Text className="text-black text-[22px] font-semibold mb-1">Ama Aidoo</Text>
                <Text className="text-gray-600 text-[16px]">ama24</Text>
              </View>
              <Pressable className="p-2 rounded-lg">
                <Image source={require("../../../assets/images/edit.png")} className="w-[30px] h-[30px]" />
              </Pressable>
            </View>

            {/* Joined & Role Info */}
            <View className="flex-row gap-x-[8%] mb-8">
              <Text className="text-gray-600 text-[16px]"> 
                <Text className="text-black">Joined: </Text>July 2025
              </Text>
              <Text className="text-gray-600 text-[16px]">
                <Text className="text-black">Role: </Text>Student
              </Text>
            </View>

            {/* Divider */}
            <View className="border-t border-gray-200 mb-6" />

            {/* Overview Section */}
            <Text className="text-gray-900 text-[22px] font-bold mb-4">Overview</Text>

            {/* Stats Grid */}
            <View className="gap-y-[5%] mb-[2%]">
              {/* Day Check-ins and Points Row */}
              <View className="flex-row gap-x-[5%]">
                <View className="flex-1 border border-gray-300 rounded-2xl px-[2%] py-[5%] flex-row items-center gap-x-[5%]">
                  <View className="items-center justify-center">
                    <Image source={require("../../../assets/images/streak.png")} className="w-[30px] h-[30px]" />
                  </View>
                  <View>
                    <Text className="text-black font-semibold text-[18px]">3</Text>
                    <Text className="text-gray-600 text-[16px]">Daily Check-ins</Text>
                  </View>
                </View>

                <View className="flex-1 border border-gray-300 rounded-2xl px-[2%] py-[5%] flex-row items-center gap-x-[5%]">
                  <View className="items-center justify-center">
                    <Image source={require("../../../assets/images/point.png")} className="w-[30px] h-[30px]" />
                  </View>
                  <View>
                    <Text className="text-black font-semibold text-[18px]">120</Text>
                    <Text className="text-gray-600 text-[16px]">Points</Text>
                  </View>
                </View>
              </View>

              {/* Level Card */}
              <View className="border border-gray-300 rounded-2xl px-[5%] py-[5%] flex-row items-center gap-x-[4%]">
                <View className="items-center justify-center">
                  <Image source={require("../../../assets/images/level.png")} className="w-[30px] h-[30px]" />
                </View>
                <View>
                  <Text className="text-black font-semibold text-[18px]">Level</Text>
                  <Text className="text-gray-600 text-[16px]">Helper Level 1</Text>
                </View>
              </View>
            </View>

            {/* Sign Out Pressable */}
            <View>
              <Pressable
                // onPress={() => navigation.navigate("Report" as never)}
                className="w-full bg-primaryBlue p-[7%] rounded-full flex flex-row items-center justify-center gap-[2%] mb-[20%]"
              >
                <Text className="text-white text-center font-semibold text-[16px]">
                  Sign Out
                </Text>
              </Pressable>
            </View>
          </View>
        </View>
      </Layout>
    </Screen>
  );
};

export default ProfileScreen;
