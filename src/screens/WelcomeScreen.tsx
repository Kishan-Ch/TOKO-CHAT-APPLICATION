import { NativeStackNavigationProp } from "@react-navigation/native-stack";
import { Image, Text, TouchableOpacity, View } from "react-native";
import { RootStack } from "../../App";
import { SafeAreaView } from "react-native-safe-area-context";
import { useTheme } from "../theme/ThemeProvider";
import { useNavigation } from "@react-navigation/native";

type WelcomeProps = NativeStackNavigationProp<RootStack, "WelcomeScreen">;

export default function WelcomeScreen() {

    const navigation = useNavigation<WelcomeProps>();

    return (
        <SafeAreaView className={`flex-1 bg-[#32839c] px-8 pt-12 pb-2`} >
            
            <View className="flex-1 items-center justify-center"> 
                <View className="items-center mb-12">
                    <Image 
                        source={require("../../assets/logo4.png")}
                        style={{ height: 170, width: 170 }}
                    />
                </View>
                <View className="items-center">
                    <Text className="text-white font-normal text-3xl mb-3 text-center">
                        Welcome to Toko!
                    </Text>

                    <Text className="text-white text-base text-center leading-6 opacity-80 px-2">
                        Free and secure calls and messages to any Toko user in the world.
                    </Text>
                </View>
            </View>

            <View className="items-center pb-4">
                
                <View className="mb-4">
                    <Text className="text-white text-center text-xs opacity-70">
                        Read our <Text className="font-semibold underline">Privacy Policy</Text>
                    </Text>
                    <Text className="text-white text-center text-xs opacity-70 mt-1 my-3">
                         By tapping "Continue" you agree to our  <Text className="text-[#91deff] underline"> Terms & Policies</Text>
                    </Text>
                </View>

                <TouchableOpacity 
                    className="bg-white rounded-full w-full py-4 items-center" 
                    onPress={() => { navigation.navigate("ContactScreen"); }}
                >
                    <Text className="text-xl text-[#32839c]">
                        Continue
                    </Text>
                </TouchableOpacity>

            </View>


        </SafeAreaView>
    );
}
