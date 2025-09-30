// import React, { useEffect } from "react";
// import { View, Text } from "react-native";
// import Svg, { Circle } from "react-native-svg";
// import Animated, {
//   useSharedValue,
//   useAnimatedProps,
//   withTiming,
// } from "react-native-reanimated";

// // 👇 make an animated version of Circle
// const AnimatedCircle = Animated.createAnimatedComponent(Circle);

// interface AnimatedCircularProgressProps {
//   percentage: number; // 0–100
//   size?: number;
//   strokeWidth?: number;
//   duration?: number; // animation duration in ms
//   onFinish?: () => void;
// }

// export function AnimatedCircularProgress({
//   percentage,
//   size = 120,
//   strokeWidth = 10,
//   duration = 2000,
//   onFinish,
// }: AnimatedCircularProgressProps) {
//   const radius = (size - strokeWidth) / 2;
//   const circumference = 2 * Math.PI * radius;

//   const progress = useSharedValue(0);

//   useEffect(() => {
//     progress.value = withTiming(percentage, { duration }, () => {
//       if (onFinish) {
//         onFinish();
//       }
//     });
//   }, []);

//   const animatedProps = useAnimatedProps(() => {
//     const strokeDashoffset =
//       circumference - (circumference * progress.value) / 100;
//     return {
//       strokeDashoffset,
//     };
//   });

//   return (
//     <View className="items-center justify-center">
//       <Svg width={size} height={size}>
//         {/* Background circle */}
//         <Circle
//           stroke="#E5E7EB"
//           fill="none"
//           cx={size / 2}
//           cy={size / 2}
//           r={radius}
//           strokeWidth={strokeWidth}
//         />

//         {/* Animated progress circle */}
//         <AnimatedCircle
//           stroke={percentage >= 80 ? "#81DEAE" : "#FBA2A2"} 
//           fill="none"
//           cx={size / 2}
//           cy={size / 2}
//           r={radius}
//           strokeWidth={strokeWidth}
//           strokeDasharray={`${circumference} ${circumference}`}
//           animatedProps={animatedProps}
//           strokeLinecap="round"
//           rotation="-90"
//           originX={size / 2}
//           originY={size / 2}
//         />
//       </Svg>
//       <Text className="absolute text-[20px] font-semibold text-gray-700">
//         {percentage}%
//       </Text>
//     </View>
//   );
// }
