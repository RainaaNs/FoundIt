import { View, ScrollView } from "react-native";
import { Header } from "../navigation/Header";
import { useFocusEffect } from "@react-navigation/native";
import { useCallback, useRef, ReactNode } from "react";

interface LayoutProps {
  children: ReactNode;
  resetScrollOnFocus?: boolean;
}

export function Layout({ children, resetScrollOnFocus = false }: LayoutProps) {
  const scrollViewRef = useRef<ScrollView>(null);

  useFocusEffect(
    useCallback(() => {
      if (resetScrollOnFocus) {
        scrollViewRef.current?.scrollTo({ y: 0, animated: false });
      }
    }, [resetScrollOnFocus])
  );

  return (
    <View className="flex-1">
      <Header />
      <ScrollView 
        ref={scrollViewRef}
        className="flex-1"
        showsVerticalScrollIndicator={false}
      >
        <View className="flex-1">
          {children}
        </View>
      </ScrollView>
    </View>
  );
}