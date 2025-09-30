
import React, { useEffect } from 'react';
import { View, Text, Image } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RootStackParamList } from '../navigation/AppNavigator';
import { Screen } from './Screen';

type SplashScreenNavigationProp = NativeStackNavigationProp<RootStackParamList, 'Splash'>;

export default function SplashScreen() {
  const navigation = useNavigation<SplashScreenNavigationProp>();

  useEffect(() => {
    const timer = setTimeout(() => {
      navigation.replace('Login'); 
    }, 2000);

    return () => clearTimeout(timer);
  }, [navigation]);

  return (
    <Screen backgroundColor="#1E3A8AC7" statusBarStyle="light" >
      <View className="flex-1 items-center justify-center">

        <Image 
          source={require('../../assets/images/splash.png')}
          className="w-[160px] h-[160px] mb-4"
          resizeMode="cover"
        />

        {/* <Text className="text-5xl font-bold text-red mb-2">FoundIt</Text>

        <Text className="text-lg text-black/80">Find what you've lost</Text> */}
        
        {/* <View className="mt-8">
          <Text className="text-white/60">Loading...</Text>
        </View> */}

      </View>
    </Screen>
  );
}