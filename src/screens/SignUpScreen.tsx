import React, { useContext, useState } from 'react';
import { SafeAreaView } from "react-native-safe-area-context";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  Image,
  FlatList,
  Pressable,
  ActivityIndicator,
  TouchableWithoutFeedback,
  Keyboard,
} from 'react-native';
import Ionicons from '@expo/vector-icons/Ionicons';
import { StatusBar } from 'expo-status-bar';
import * as ImagePicker from 'expo-image-picker';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RootStack } from '../../App';
import { useNavigation } from '@react-navigation/native';
import { useUserRegistration } from '../components/UserContext';
import { ALERT_TYPE, Toast } from 'react-native-alert-notification';
import { validateName, validateProfileImage } from '../util/Validation';
import { createNewAccount } from '../api/UserService';
import { AuthContext } from '../components/AuthProvider';

type SignUpScreenProps = NativeStackNavigationProp<RootStack, "SignUpScreen">;

export default function SignUpScreen() {

  const navigation = useNavigation<SignUpScreenProps>();
  const [image, setImage] = useState<string | null>(null);

  const [loading, setLoading] = useState(false);

  const { userData, setUserData } = useUserRegistration();

  const pickImage = async () => {
    let result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ["images"],
      allowsEditing: true,
      aspect: [4, 3],
      quality: 1
    });
    if (!result.canceled) {
      setImage(result.assets[0].uri);
      const asset = result.assets[0];
      setUserData((prev) => ({
        ...prev,
        profileImage: asset.uri,
      }));
    }
  };

  const avatars = [
    require("../../assets/avatar/avatar1.png"),
    require("../../assets/avatar/avatar2.png"),
    require("../../assets/avatar/avatar3.png"),
    require("../../assets/avatar/avatar4.png"),
    require("../../assets/avatar/avatar5.png"),
    require("../../assets/avatar/avatar6.png"),
    require("../../assets/avatar/avatar7.png"),
    require("../../assets/avatar/avatar8.png"),
  ];

  const [showAvatars, setShowAvatars] = useState(false);

  const visibleAvatars = () => {
    setShowAvatars(!showAvatars);
  };


  const auth = useContext(AuthContext);

  return (
    <SafeAreaView className="flex-1 bg-white dark:bg-slate-900">
      <StatusBar style="dark" />

      <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
        <View className="flex-1 items-center px-6 pt-5 mt-10">

          <Text className="text-xl font-semibold text-gray-900 dark:text-white mb-2">Profile info</Text>
          <Text className="text-sm text-gray-600 dark:text-gray-500 text-center mb-10 leading-5">
            Please provide your name and an optional profile photo
          </Text>

          <Pressable
            className="mb-10 relative"
            onPress={pickImage}
          >
            <View className="w-[150px] h-[150px] rounded-full bg-gray-200 justify-center items-center overflow-hidden border-2 border-gray-400">
              {image ? (
                <Image
                  source={{ uri: image }}
                  className="h-full w-full rounded-full"
                  resizeMode="cover"
                />
              ) : (
                <Image
                  source={require("../../assets/user.jpeg")}
                  className="h-full w-full rounded-full opacity-100"
                  resizeMode="cover"
                />
              )}
            </View>


            <View className="absolute bottom-0 right-0 p-2 rounded-full bg-green-500 border-2 border-white shadow-md">
              <Ionicons name="camera" size={20} color="white" />
            </View>
          </Pressable>

          <View className="flex-row items-center w-full max-w-xs border-b-2 border-[#32839c] pb-1">
            <TextInput
              className="flex-1 h-15 text-xl text-center text-gray-500"
              placeholder="Type your name here"
              maxLength={25}
              value={userData.name}
              onChangeText={(text) => {
                setUserData((previous) => ({
                  ...previous,
                  name: text,
                }));
              }}
              placeholderTextColor="#9CA3AF"
            />
            <Ionicons name="happy-outline" size={24} color="#9CA3AF" className="ml-2 pr-1" />
          </View>

          <View className='mt-8'>
            <TouchableOpacity onPress={visibleAvatars}>
              <Text className='text-blue-600 font-medium text-lg'>
                Select Avatar
              </Text>
            </TouchableOpacity>
          </View>

          {showAvatars && (
            <View className="w-full mt-4 p-2 border-t border-gray-200">
              <Text className="text-sm font-semibold text-gray-700 dark:text-gray-500 mt-1 mb-2">Choose an Avatar:</Text>
              <FlatList
                data={avatars}
                renderItem={({ item }) => (
                  <TouchableOpacity
                    className="w-20 h-20 rounded-full justify-center items-center m-2 border border-gray-300 overflow-hidden"
                    onPress={() => {
                      setImage(Image.resolveAssetSource(item).uri);
                      setUserData((previous) => ({
                        ...previous,
                        profileImage: Image.resolveAssetSource(item).uri,
                      }));
                      setShowAvatars(false);
                    }}
                  >
                    <Image
                      source={item}
                      className="w-full h-full rounded-full"
                      resizeMode="cover"
                    />
                  </TouchableOpacity>
                )}
                keyExtractor={(_, index) => index.toString()}
                horizontal
                showsHorizontalScrollIndicator={false}
                contentContainerStyle={{ paddingHorizontal: 10 }}
              />

            </View>

          )}

        </View>
      </TouchableWithoutFeedback>

      <Pressable
        disabled={loading ? true : false}
        className="rounded-full py-4 items-center mx-8 mb-4 bg-[#32839c] dark:bg-white mt-4"
        onPress={async () => {

          let validName = validateName(userData.name);
          const selectedImageUri = image || userData.profileImage || null;
          const defaultImage = Image.resolveAssetSource(require("../../assets/user.jpeg")).uri;
          const isDefaultImage = selectedImageUri === defaultImage;

          const validProfile = validateProfileImage(
            !selectedImageUri || isDefaultImage
              ? null
              : { uri: selectedImageUri, type: "image/jpeg", fileSize: 0 }
          );

          if (validProfile) {
            Toast.show({
              type: ALERT_TYPE.WARNING,
              title: "WARNING",
              textBody: "Select a profile image or an avatar",
            });
          } else if (validName) {
            Toast.show({
              type: ALERT_TYPE.WARNING,
              title: "WARNING",
              textBody: validName,
            });
          } else {
            try {
              setLoading(true);
              const response = await createNewAccount(userData);
              if (response.status) {
                const id = response.userId;
                if (auth) {
                  await auth.signUp(String(id));
                  navigation.replace("HomeScreen");
                }
                setLoading(false);
                setUserData((previous) => ({
                  ...previous,
                  profileImage: image || userData.profileImage,
                }));
                navigation.replace("HomeScreen");
              } else {
                Toast.show({
                  type: ALERT_TYPE.WARNING,
                  title: "WARNING",
                  textBody: response.message,
                });
              }
            } catch (error) {
              console.log(error);
            } finally {
              setLoading(false);
            }

          }



        }
        }
      >
        {
          loading ? (<ActivityIndicator size={"large"} className='text-gray-700' />) : (
            <Text className="text-lg  dark:text-black text-white font-bold">
              Finish
            </Text>
          )
        }
      </Pressable>
    </SafeAreaView >
  );
}