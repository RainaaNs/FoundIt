import React from 'react'
import { View, Text, Image, Pressable } from 'react-native'
import { Screen } from '../Screen'
import { Layout } from '../Layout'

const HomeScreen = () => {
  return (
    <Screen>
      <Layout resetScrollOnFocus={true}>
      <View className="m-[4%]">
        

          <View className="text-center mb-[16%]">
            <Text className="text-black font-bold text-[24px] mb-[1%]">Lost or found something?</Text>
            <Text className="text-gray-800 text-[16px]">Let's help you get it back where it belongs.</Text>
          </View>
        
          <View className='flex flex-col mb-[14%]'>
            <Pressable className="bg-primaryBlue p-[7%] rounded-full flex flex-row items-center justify-center gap-[2%] mb-[9%]">
              <Image source={require("../../../assets/images/searchHome.png")} className="w-[20px] h-[20px]" />
              <Text className='text-white font-bold text-[16px]'>I Lost Something</Text>
            </Pressable>

            <Pressable className="bg-secondaryBlue p-[7%] rounded-full flex flex-row items-center justify-center gap-[2%]">
              <Image source={require("../../../assets/images/folderHome.png")} className="w-[20px] h-[20px]" />
              <Text className='text-white font-bold text-[16px]'>I Found Something</Text>
            </Pressable>
          </View>


        
        <View className="">
          <Text className="text-black text-[15px] font-semibold">Recent</Text>
        
          <View className="flex flex-col items-center justify-center py-[9%]">
            <View className="mb-6 ">
              <Image source={require("../../../assets/images/noActivityIllustration.png")} className="w-[130px] h-[130px]" resizeMode='contain'/>
            </View>
          
            <Text className="text-black text-[20px] font-semibold mb-[1%]">No activity yet!</Text>
            <Text className="text-gray-500 text-[14px] text-center w-[80%]">Start exploring and your activity will appear here.</Text>
          </View>
        </View>

      </View>
      </Layout>
    </Screen>
  )
}

export default HomeScreen