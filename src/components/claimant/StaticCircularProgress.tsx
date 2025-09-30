import React from "react";
import { View, Text } from "react-native";
import Svg, { Circle } from "react-native-svg";

interface CircularProgressProps {
  percentage: number; // 0 - 100
  size?: number;
  strokeWidth?: number;
}

export function StaticCircularProgress({
  percentage,
  size = 80,
  strokeWidth = 8,
}: CircularProgressProps) {
  const radius = (size - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset =
    circumference - (circumference * percentage) / 100;

  const progressColor = percentage >= 80 ? "#81DEAE" : "#FBA2A2"; 

  return (
    <View className="items-center justify-center">
      <Svg width={size} height={size}>
        {/* Background circle */}
        <Circle
          stroke="#E5E7EB" 
          fill="none"
          cx={size / 2}
          cy={size / 2}
          r={radius}
          strokeWidth={strokeWidth}
        />
        {/* Progress circle */}
        <Circle
          stroke={progressColor}
          fill="none"
          cx={size / 2}
          cy={size / 2}
          r={radius}
          strokeWidth={strokeWidth}
          strokeDasharray={`${circumference} ${circumference}`}
          strokeDashoffset={strokeDashoffset}
          strokeLinecap="round"
          rotation="-90"
          originX={size / 2}
          originY={size / 2}
        />
      </Svg>
      <Text className="absolute text-[20px] font-semibold text-gray-700">
        {percentage}%
      </Text>
    </View>
  );
}

// Example usage:
// <StaticCircularProgress percentage={92} /> ✅ green
// <StaticCircularProgress percentage={75} /> ✅ red
