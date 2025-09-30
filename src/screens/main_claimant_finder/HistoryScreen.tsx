
import { useEffect, useRef, useState } from "react";
import { View, Text,  Animated, Dimensions } from "react-native";
import { Screen } from "../Screen";
import { Layout } from "../Layout";
import C_History from "../../components/claimant/C_History";
import F_History from "../../components/finder/F_History";

import { useNavigation } from "@react-navigation/native";
import { NativeStackNavigationProp } from "@react-navigation/native-stack";
import { RootStackParamList } from "../../navigation/AppNavigator";

type NavigationProp = NativeStackNavigationProp<RootStackParamList>;


const HistoryScreen = () => {
  const [reportType, setReportType] = useState<"lost" | "found">("lost");
  const navigation = useNavigation<NavigationProp>();

  
  // animation
  const translateX = useRef(new Animated.Value(0)).current;
  const screenWidth = Dimensions.get("window").width;
  const containerWidth = screenWidth * 0.95;
  const segmentWidth = containerWidth / 2 - 8;

  useEffect(() => {
    Animated.spring(translateX, {
      toValue: reportType === "lost" ? 0 : segmentWidth,
      useNativeDriver: true,
    }).start();
  }, [reportType]);



  return (
    <Screen>
    <Layout resetScrollOnFocus={true}>
      <View className="m-[4%]">

        <View className="mb-4">
          <Text className="text-black text-[24px] font-semibold mb-1">
            History
          </Text>
        </View>

        {/* Toggle Bar */}
        
        <View className="items-center mb-6">
            <View className="flex-row bg-gray-200 rounded-full p-[2%] w-[95%] relative">
              <Animated.View
                className="absolute top-1 bottom-1 bg-green-500 rounded-full w-1/2"
                style={{ transform: [{ translateX }] }}
              />

              <View
                className="flex-1 items-center justify-center py-3"
                onTouchStart={() => setReportType("lost")}
              >
                <Text
                  className={`font-medium text-[16px] ${
                    reportType === "lost" ? "text-white" : "text-gray-600"
                  }`}
                >
                  Report a lost item
                </Text>
              </View>

              <View
                className="flex-1 items-center justify-center py-3"
                onTouchStart={() => setReportType("found")}
              >
                <Text
                  className={`font-medium text-[16px] ${
                    reportType === "found" ? "text-white" : "text-gray-600"
                  }`}
                >
                  Report a found item
                </Text>
              </View>
            </View>
          </View>

          <View>
            {reportType === "lost" 
                ? <C_History />
                : <F_History />
            }
          </View>
        
       
      </View>
    </Layout>
    </Screen>
  );
}

export default HistoryScreen


// reportType and type are the same literally, will have to consider changing the name later