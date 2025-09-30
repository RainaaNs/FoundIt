import React, { useState } from "react";
import { View, Text, TextInput, Alert, Image, TouchableOpacity, Pressable } from "react-native";
import { useAuth } from "../../../context/AuthContext";
import { Screen } from "../../Screen";
import Checkbox from 'expo-checkbox';
// import AsyncStorage from "@react-native-async-storage/async-storage";

export default function LoginScreen({ navigation }: any) {
  const { login } = useAuth();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(false);


  const handleLogin = async () => {
  const success = login(email, password, rememberMe);
  if (!success) {
    Alert.alert("Please check your credentials again.");
    return;
  }
  navigation.replace("Home");
};



  return (
    <Screen>
      <View className="flex-1 m-[6%]">
        <Image source={require("../../../../assets/images/splash.png")} className="w-10 h-10 self-end" />

        <View className="mt-[20%] mb-[15%]">

          <Text className="text-[30px] font-bold">Welcome back to FoundIt</Text>
          <Text className="w-[80%] mt-[1%]">Don’t miss an opportunity to easily report, find or manage items at FoundIt!</Text>

         {/* text fields view */}
          <View className="my-[12%] gap-y-7">

            {/* email */}
            <View className="border border-lightGray rounded-xl flex flex-row items-center justify-between w-full px-[4%] py-[2%]">
              <View className="w-fit">
                <Image source={require("../../../../assets/images/email.png")} className="w-[25px] h-[25px]"/>
              </View>
              <View className="w-[75%]">
                <Text className=" text-darkGray w-full px-[1%]">Email Address</Text>
                <TextInput 
                  className="rounded py-[1%] w-full"
                  placeholder="Enter your email"
                  placeholderTextColor="#9CA3AF"
                  value={email} 
                  onChangeText={setEmail}
                  keyboardType="email-address"
                  autoCapitalize="none" />
              </View>
              {/* simulated empty space */}
              <View className="w-fit">
                <View className="w-[25px] h-[25px] border-white border-2"></View>
              </View>
            </View>

           {/* password */}
           <View>
              <View className="border border-lightGray rounded-xl flex flex-row items-center justify-between w-full px-[4%] py-[2%]">
                <View className="w-fit">
                  <Image source={require("../../../../assets/images/lock.png")} className="w-[25px] h-[25px] " />
                </View>
                <View className="w-[75%]">
                  <Text className="w-full text-darkGray px-[1%]">Password</Text>
                  <TextInput
                    className=" rounded py-[1%] w-full"
                    placeholder="Enter your password"
                    placeholderTextColor="#9CA3AF"
                    onChangeText={setPassword}
                    secureTextEntry={!showPassword}
                  />
                </View>
                <View className="w-fit">
                  <TouchableOpacity onPress={() => setShowPassword(!showPassword)}>
                    <Image source={showPassword ? require("../../../../assets/images/eyeOpened.png") : require("../../../../assets/images/eye.png")} className="w-[25px] h-[25px]" />
                  </TouchableOpacity>
                </View>
              </View>

              {/* remember me x forgot password*/}
              <View className="flex-row justify-between px-[1%]">
                <View className="flex-row items-center my-[3%]">
                  <Checkbox
                    value={rememberMe}
                    onValueChange={setRememberMe}
                    color={rememberMe ? "#10B981" : "#10B981"}
                  />
                  <Text className="ml-2 text-black font-semibold">Remember Me</Text>
                </View>
                <View className="flex-row items-center my-[3%]">
                  <Text className="text-transparentBlue font-semibold">Forgot Password?</Text>
                </View>
              </View>
            </View>

          </View>

          <Pressable className="bg-primaryBlue p-[7%] rounded-full">
            <Text 
              className="text-white font-bold text-center"
              onPress={handleLogin}
              >Login</Text>
          </Pressable>

        </View>

       <Text className="text-center font-semibold">Don’t have an account?{" "}
          <Text
            className="text-transparentBlue font-semibold"
            onPress={() => navigation.navigate("SignUp")}
          >
            Sign up here
          </Text>
       </Text>

      </View>
    </Screen>
  );
}
