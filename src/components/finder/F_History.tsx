import React from "react"
import { Text, View, Image } from "react-native"
import bag from "../../../assets/images/bag.png"


const F_History = () => {
  // Mock data for history items
  const historyItems = [
    {
        id: 1,
        image: bag,
        title: "Black Backpack (Electronics...",
        subtitle: "Found by: Sarah K (ID: 324)",
        statusText: "Waiting to be registered in the app...",
        statusColor: "text-primaryOrange",
        badge: "Pending",
        badgeColor: "border-primaryOrange text-primaryOrange bg-opaqueOrange",
        date: "08/09/2025",
    },
    {
        id: 2,
        image: bag,
        title: "Black Backpack (Electronics...",
        subtitle: "Found by: Sarah K (ID: 324)",
        statusText: "Item claimed by owner",
        statusColor: "text-secondaryBlue",
        badge: "Claimed",
        badgeColor: "border-secondaryBlue text-secondaryBlue bg-opaqueBlue",
        date: "08/09/2025",
    },
    {
        id: 3,
        image: bag,
        title: "Black Backpack (Electronics...",
        subtitle: "Found by: Sarah K (ID: 324)",
        statusText: "Possible claimant to be approved...",
        statusColor: "text-darkGray",
        badge: "In Process",
        badgeColor: "border-darkGray text-darkGray bg-opaqueGray",
        date: "08/09/2025",
    },
    {
        id: 4,
        image: bag,
        title: "Black Backpack (Electronics...",
        subtitle: "Found by: Sarah K (ID: 324)",
        statusText: "Item successfully returned to owner",
        statusColor: "text-primaryGreen",
        badge: "Returned",
        badgeColor: "border-primaryGreen text-primaryGreen bg-opaqueGreen",
        date: "08/09/2025",
    },
    {
        id: 5,
        image: bag,
        title: "Black Backpack (Electronics...",
        subtitle: "Found by: Sarah K (ID: 324)",
        statusText: "Waiting to be registered in the app...",
        statusColor: "text-primaryOrange",
        badge: "Pending",
        badgeColor: "border-primaryOrange text-primaryOrange bg-opaqueOrange",
        date: "08/09/2025",
    },
  ];

  return (
    // Claimant History item list
    <View className="space-y-4">
      {historyItems.map((item) => (
        <View
          key={item.id}
          className="flex-row items-start  bg-gray-50 rounded-xl"
        >

          {/* Item Row */}
          <View className="flex flex-row items-center w-full justify-between py-[3%] border-b border-gray-200">
             
             <View className="gap-[3%] flex flex-row items-center">
                {/* Item Image */}
                <View className="">
                    <View className="w-[60px] h-[60px] rounded-full border-gray-400 border-2 items-center justify-center overflow-hidden ">
                        <Image source={item.image} className="w-[60px] h-[60px]" resizeMode="cover" />
                    </View>
                </View>

                {/* Title and Subtitle */}
                <View className="flex flex-col">
                    <Text className="text-black font-semibold text-[14px] mb-1">
                    {item.title}
                    </Text>
                    <Text className="text-gray-600 text-[14px] mb-1">{item.subtitle}</Text>
                    <Text className={`text-sm ${item.statusColor}`}>{item.statusText}</Text>
                </View>
            </View>

            {/* Status and Date */}
            <View className="flex flex-col">
                <Text className={`py-[3%] px-[2%] border rounded-full text-[12px] text-center ${item.badgeColor} bg-white`}>{item.badge}</Text>
                <Text className="text-[12px] text-gray-500 self-end">{item.date}</Text>
            </View>

          </View>

        </View>
      ))}
    </View>
  );
};

export default F_History;
