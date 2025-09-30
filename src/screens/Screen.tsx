import { ReactNode } from "react";
import { StatusBar } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

type ScreenProps = {
  children: ReactNode;
  backgroundColor?: string;
  statusBarStyle?: "light" | "dark";
};

export function Screen({
  children,
  backgroundColor = "#ffffff",
  statusBarStyle = "dark",
}: ScreenProps) {
  return (
    <SafeAreaView style={{ flex: 1, backgroundColor }}>
      <StatusBar
        backgroundColor={backgroundColor}
        barStyle={statusBarStyle === "light" ? "light-content" : "dark-content"}
      />
      {children}
    </SafeAreaView>
  );
}



