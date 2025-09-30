import React, { useState } from 'react'
import { View, Pressable, Image, TextInput, Text } from 'react-native'
import { Picker } from "@react-native-picker/picker";


type ReportFormProps = {
  type: "lost" | "found";
  onSubmit: (formData: any) => void;
};

const ReportForm: React.FC<ReportFormProps> = ({ type, onSubmit }) => {
  const [itemType, setItemType] = useState("Bag");
  const [itemColor, setItemColor] = useState("Brown");
  const [location1, setLocation1] = useState("");
  const [description, setDescription] = useState("");

  const handleSubmit = () => {
    const formData = { itemType, itemColor, location1, description };
    onSubmit(formData);
  };

  return (
    <View>
      {/* Item Type */}
      <View className="mb-4">
        <Text className="text-gray-900 mb-2 text-[16px]">
            <>
            <Text> What type of item is it?</Text>
            <Text style={{ color: "red", fontSize: 12 }}> *</Text>
            </>
        </Text>
        <View className="border border-gray-300 rounded-lg">
          <Picker
            selectedValue={itemType}
            onValueChange={(value) => setItemType(value)}
          >
            <Picker.Item label="Bag" value="Bag" />
            <Picker.Item label="Phone" value="Phone" />
            <Picker.Item label="Wallet" value="Wallet" />
            <Picker.Item label="Keys" value="Keys" />
            <Picker.Item label="Jewelry" value="Jewelry" />
            <Picker.Item label="Electronics" value="Electronics" />
            <Picker.Item label="Clothing" value="Clothing" />
            <Picker.Item label="Other" value="Other" />
          </Picker>
        </View>
      </View>

      {/* Item Color */}
      <View className="mb-4">
        <Text className="text-gray-900 mb-2 text-[16px]">
            <>
            <Text> What colour is the item?</Text>
            <Text style={{ color: "red", fontSize: 12 }}> *</Text>
            </>
        </Text>
        <View className="border border-gray-300 rounded-lg">
          <Picker
            selectedValue={itemColor}
            onValueChange={(value) => setItemColor(value)}
          >
            <Picker.Item label="Brown" value="Brown" />
            <Picker.Item label="Black" value="Black" />
            <Picker.Item label="White" value="White" />
            <Picker.Item label="Gray" value="Gray" />
            <Picker.Item label="Red" value="Red" />
            <Picker.Item label="Blue" value="Blue" />
            <Picker.Item label="Green" value="Green" />
            <Picker.Item label="Yellow" value="Yellow" />
            <Picker.Item label="Pink" value="Pink" />
            <Picker.Item label="Purple" value="Purple" />
            <Picker.Item label="Orange" value="Orange" />
            <Picker.Item label="Multi-colored" value="Multi-colored" />
          </Picker>
        </View>
      </View>

      {/* Location */}
      <View className="mb-4">
        <Text className="text-gray-900  mb-2 text-[16px]">
          <>
          <Text>
            {type === "lost" 
                ? "Where did you last see the item?" 
                : "Where did you find the item?"}
          </Text>
          <Text style={{ color: 'red', fontSize: 12 }}>{' '}*</Text>
          </>
        </Text>
        <TextInput
          value={location1}
          onChangeText={setLocation1}
          placeholder={type === "lost" ? "Enter last seen location" : "Enter found location"}
          className="w-full px-[2%] py-[4%] border border-gray-300 rounded-lg text-[16px]"
        />
      </View>

      {/* Item Title - found item form only */}
      {type === "found" && (
        <View className="mb-4">
            <Text className="text-gray-900 mb-2 text-[16px]">
            <>
            <Text>Provide a title for the found item</Text>
            <Text style={{ color: "red", fontSize: 12 }}> *</Text>
            </>
            </Text>
            <TextInput
            value={location1}
            onChangeText={setLocation1}
            placeholder="e.g. Black wallet, brown leather"
            className="w-full px-[2%] py-[4%] border border-gray-300 rounded-lg text-[16px]"
            />
        </View>
        )}

      {/* Description */}
        <View className="mb-6">
          <Text className="text-gray-900 mb-2 text-[16px]">
            <>
            <Text>Describe the item in detail</Text>
            <Text style={{ color: 'red', fontSize: 12 }}>
              {' '}*
            </Text>
            </>
          </Text>
          <TextInput
            value={description}
            onChangeText={setDescription}
            textAlignVertical="top"
            multiline
            numberOfLines={4}
            placeholder="Provide detailed description..."
            className="w-full h-[110px] px-[2%] py-[4%] border border-gray-300 rounded-lg text-top text-[16px]"
          />
        </View>

       {/* Upload Item */}
       <View className="mb-4"> 
            <Text className="text-gray-900 mb-2 text-[16px]"> 
             {type === "lost" 
                ? "Upload a photo of the item (if any)" 
                : (
                    <>
                    <Text>Upload a photo of the item</Text>
                    <Text style={{ color: 'red', fontSize: 12 }}>{' '}*</Text>
                    </>
                )
                }
            </Text> 
            <View className="border-2 border-dashed border-gray-300 rounded-lg p-8 items-center justify-center"> 
                <Image source={require("../../assets/images/upload.png")} // dummy icon 
                className="w-8 h-8 mb-2" /> 
                <Text className="text-gray-500 text-[16px]">
                    Tap to upload
                </Text> 
            </View> 
        </View>

      {/* Submit */}
      <Pressable
        onPress={handleSubmit}
        className="w-full bg-primaryBlue p-[7%] rounded-full flex flex-row items-center justify-center gap-[2%] my-[5%]"
      >
        <Text className="text-white text-center font-semibold text-[16px]">
          Submit
        </Text>
      </Pressable>
    </View>
  );
};

export default ReportForm;
