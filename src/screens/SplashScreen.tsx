import { StatusBar } from "expo-status-bar";
import { Image, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import "../../global.css";
import Animated, { useAnimatedStyle, useSharedValue, withTiming } from "react-native-reanimated";
import { useEffect } from "react";
import { useNavigation } from "@react-navigation/native";
import { NativeStackNavigationProp } from "@react-navigation/native-stack";
import { RootStack } from "../../App";
import { useWebSocketPing } from "../socket/UseWebSocketPing";

type Props = NativeStackNavigationProp<RootStack, "SplashScreen">;

export default function SplashScreen() {
    useWebSocketPing(4000 * 60);
    const navigation = useNavigation<Props>();

    const opacity = useSharedValue(0);

    useEffect(() => {
        opacity.value = withTiming(1, { duration: 2000 });
        // const timer = setTimeout(() => {
        //     navigation.replace("WelcomeScreen");
        // }, 3000);

        // return (() => {
        //     clearInterval(timer);
        // });

    }, [navigation,opacity]);

    const animatedStyle = useAnimatedStyle(() => {
        return { opacity: opacity.value }
    });

    return (
        <SafeAreaView className='flex-1 bg-[#32839c] dark:bg-[#282828] justify-center items-center '>
            <StatusBar hidden={true} />
            <View className='justify-center items-center mt-[-15%]'>

                <Animated.View style={animatedStyle}>
                    <View >
                        <Image source={require("../../assets/logo2.png")}
                            style={{ height: 280, width: 280 }}
                        />
                    </View>
                </Animated.View>

                <Text className='mt-[-30] uppercase text-gray-200 dark:text-[#FFFFFF]'>
                    Loading....
                </Text>
            </View>
            <Animated.View className="absolute bottom-10">
                <View className="bottom-0 mb-10 flex-1 justify-center items-center">
                    <Text className="text-xs text-gray-300">POWERED BY: {process.env.EXPO_PUBLIC_APP_OWNER}</Text>
                    <Text className="text-xs text-gray-300">VERSION: {process.env.EXPO_PUBLIC_APP_VERSION}</Text>
                </View>
            </Animated.View>
        </SafeAreaView>
    );

}