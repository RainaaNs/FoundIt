import { Image, View } from "react-native";
import { useRoute } from "@react-navigation/native";

export function Header() {
  const route = useRoute();

  return (
    <View className="flex flex-row w-full items-center justify-between py-[5%] px-[4%]">
      <Image
        source={require("../../assets/images/splash.png")}
        className="w-10 h-10"
      />

      <View className="flex flex-row items-center justify-between gap-x-[9%]">
        {route.name === "Home" && (
          <Image
            source={require("../../assets/images/search.png")}
            className="w-[30px] h-[30px]"
          />
        )}
        <Image
          source={require("../../assets/images/bell.png")}
          className="w-[30px] h-[30px]"
        />
        <Image
          source={require("../../assets/images/profile.png")}
          className="w-[30px] h-[30px]"
        />
      </View>
    </View>
  );
}
