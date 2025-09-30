import { MoreVertical } from "lucide-react-native";
import React, { useState } from "react";
import { View, Text, Image, ScrollView, Pressable, TextInput, ActivityIndicator } from "react-native";

import { Screen } from "../Screen";
import ProcessHeader from "../../components/ProcessHeader";

import { RootStackParamList } from "../../navigation/AppNavigator";
import { NativeStackScreenProps } from "@react-navigation/native-stack";

type OwnerVerificationProps = NativeStackScreenProps<
  RootStackParamList,
  "OwnerVerification"
>;

export default function OwnerVerification({ navigation }: OwnerVerificationProps) {
  const [answers, setAnswers] = useState({
    location: "",
    description: "",
    uniqueMarks: "",
    lastSeen: "",
    proofOfOwnership: "",
  });

  const handleChange = (key: keyof typeof answers, value: string) => {
    setAnswers((prev) => ({ ...prev, [key]: value }));
  };

  const [loading, setLoading] = useState(false);
  
  const handleCheckScore = () => {
        console.log("Submitted answers:", answers);
        setLoading(true);
        setTimeout(() => {
            setLoading(false);
            navigation.navigate("ItemDetailsPercentage");
        }, 2000);
        
    };
        

  return (
    <Screen>
      <ProcessHeader
        title="Owner Verification"
        showBack={true}
        showClose={true}
      />
        {loading ? (
            <View className="flex-1 items-center justify-center">
            <ActivityIndicator size="large" color="#2563EB" />
            <Text className="mt-2 text-gray-700">Loading item's match score...</Text>
            </View>
        ) : (
               
      
        <ScrollView className="px-4 pt-6 pb-6 flex-1">
            {/* Question 1: Location */}
            <View className="mb-4">
            <Text className="text-gray-900 mb-2 text-[16px]">
                Where did you last see this item?
                <Text style={{ color: "red", fontSize: 12 }}> *</Text>
            </Text>
            <TextInput
                value={answers.location}
                onChangeText={(val) => handleChange("location", val)}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg text-[16px]"
                placeholder="Enter location"
            />
            </View>

            {/* Question 2: Description */}
            <View className="mb-4">
            <Text className="text-gray-900 mb-2 text-[16px]">
                Describe the item in detail
                <Text style={{ color: "red", fontSize: 12 }}> *</Text>
            </Text>
            <TextInput
                value={answers.description}
                onChangeText={(val) => handleChange("description", val)}
                textAlignVertical="top"
                multiline
                numberOfLines={4}
                placeholder="Provide detailed description..."
                className="w-full h-[110px] px-4 py-3 border border-gray-300 rounded-lg text-[16px]"
            />
            </View>

            {/* Question 3: Unique Marks */}
            <View className="mb-4">
            <Text className="text-gray-900 mb-2 text-[16px]">
                Does the item have any unique marks, labels, or scratches?
                <Text style={{ color: "red", fontSize: 12 }}> *</Text>
            </Text>
            <TextInput
                value={answers.uniqueMarks}
                onChangeText={(val) => handleChange("uniqueMarks", val)}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg text-[16px]"
                placeholder="e.g., name tag, small tear, sticker..."
            />
            </View>

            {/* Question 4: Last Seen */}
            <View className="mb-4">
            <Text className="text-gray-900 mb-2 text-[16px]">
                When was the last time you used or saw this item?
                <Text style={{ color: "red", fontSize: 12 }}> *</Text>
            </Text>
            <TextInput
                value={answers.lastSeen}
                onChangeText={(val) => handleChange("lastSeen", val)}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg text-[16px]"
                placeholder="Enter approximate date/time"
            />
            </View>

            {/* Question 5: Proof of Ownership */}
            <View className="mb-6">
            <Text className="text-gray-900 mb-2 text-[16px]">
                Can you provide any proof of ownership (receipt, serial number, etc.)?
                <Text style={{ color: "red", fontSize: 12 }}> *</Text>
            </Text>
            <TextInput
                value={answers.proofOfOwnership}
                onChangeText={(val) => handleChange("proofOfOwnership", val)}
                textAlignVertical="top"
                multiline
                numberOfLines={3}
                placeholder="e.g., receipt number, serial code, purchase details..."
                className="w-full h-[90px] px-4 py-3 border border-gray-300 rounded-lg text-[16px]"
            />
            </View>

            {/* Submit */}
            <Pressable
            onPress={() => handleCheckScore()}
            className="w-full bg-primaryBlue p-[7%] rounded-full flex flex-row items-center justify-center gap-[2%]"
            >
            <Text className="text-white text-center font-semibold text-[16px]">
                Check Item Match Score
            </Text>
            </Pressable>
        </ScrollView>
        )}
    </Screen>
  );
}
