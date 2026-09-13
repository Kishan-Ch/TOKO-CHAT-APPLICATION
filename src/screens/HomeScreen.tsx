import { NativeStackNavigationProp } from "@react-navigation/native-stack";
import { ActivityIndicator, FlatList, Image, Modal, Text, TextInput, TouchableOpacity, View } from "react-native";
import { RootStack } from "../../App";
import { useNavigation } from "@react-navigation/native";
import { SafeAreaView } from "react-native-safe-area-context";
import React, { useEffect, useLayoutEffect, useState } from "react";
import Ionicons from '@expo/vector-icons/Ionicons';
import { StatusBar } from "expo-status-bar";
import { LinearGradient } from "expo-linear-gradient";
import { useChatList } from "../socket/UseChatList";
import { formatChatTime } from "../util/DateFormatter";
import { useTheme } from "../theme/ThemeProvider";

type HomeScreenProps = NativeStackNavigationProp<RootStack, "HomeScreen">;

const CATEGORIES = [
    { id: 'all', label: 'All', count: 0 },
    { id: 'unread', label: 'Unread', count: 57 },
    { id: 'favorites', label: 'Favorites', count: 0 },
    { id: 'groups', label: 'Groups', count: 23 },
    { id: '+', label: '+', count: 0 },
];

export default function HomeScreen() {
    const navigation = useNavigation<HomeScreenProps>();
    const { applied } = useTheme();
    const [loading, setLoading] = useState(true);

    const [search, setSearch] = useState("");
    const chatList = useChatList();

    useLayoutEffect(() => {
        navigation.setOptions({
            headerLeft: () => (
                <View className="pb-2">
                    <Image
                        source={require("../../assets/ic.png")}
                        style={{ height: 30, width: 90 }} className="mx-2 mt-2"
                    />
                </View>
            ),
            title: "",
            headerRight: () => (
                <View className="flex-row space-x-4 p-2">
                    <TouchableOpacity className="me-5">
                        <Ionicons name="camera" size={24} color="white" />
                    </TouchableOpacity>
                    <TouchableOpacity>
                        <Ionicons name="ellipsis-vertical" size={24} color="white" />
                    </TouchableOpacity>

                </View>
            ),
            headerStyle: { backgroundColor: "#32839c", },
            contentStyle: { marginBottom: 0, }
        });
    }, [navigation]);

    const filteredChats = (chatList || [])
        .filter((chat) => {
            const friendName = chat.friendName ? chat.friendName.toLowerCase() : "";
            const message = chat.message ? chat.message.toLowerCase() : "";
            const searchText = search.toLowerCase();

            return friendName.includes(searchText) || message.includes(searchText);
        })
        .sort(
            (a, b) =>
                new Date(b.lastTimeStamp).getTime() -
                new Date(a.lastTimeStamp).getTime()
        );

    const renderItem = ({ item }: any) => (

        <TouchableOpacity className="flex-row items-center p-4 border-b border-gray-200 dark:border-gray-700 my-1"
            onPress={() => {
                navigation.navigate("SingleChatScreen", {
                    chatId: item.friendId,
                    friendName: item.friendName,
                    lastSeenTime: formatChatTime(item.lastTimeStamp),
                    profileImage: item.profileImage,
                });
            }}>
            <View className="w-14 h-14 rounded-full bg-[#8AD0E6] items-center justify-center overflow-hidden">
                {item.profileImage && item.profileImage.trim() !== "" ? (
                    <Image
                        source={{ uri: item.profileImage }}
                        className="w-14 h-14 rounded-full"
                        resizeMode="cover"
                    />
                ) : (
                    <Text className="text-white text-lg font-bold">
                        {item.friendName
                            ? item.friendName
                                .split(" ")
                                .map((n: string) => n[0])
                                .join("")
                                .toUpperCase()
                            : "?"}
                    </Text>
                )}
            </View>
            {/* <Image source={{ uri: item.profileImage }} className="h-14 w-14 rounded-3xl bg-[#8AD0E6]" /> */}

            <View className="flex-1 ml-4 flex-row justify-between items-center">
                <View className="flex-1">
                    <Text className="font-bold text-lg text-gray-900 dark:text-white">{item.friendName}</Text>
                    <Text className="text-gray-600 dark:text-gray-300 mt-1" numberOfLines={1}>
                        {item.lastMessage}
                    </Text>
                </View>

                <View className="items-end ml-2">
                    <Text className="text-xs font-bold text-gray-500 dark:text-gray-400 my-[-5]">
                        {formatChatTime(item.lastTimeStamp)}
                    </Text>

                    {item.unreadCount > 0 && (
                        <View className="bg-green-500 rounded-full min-w-5 h-5 px-1 items-center justify-center mt-4">
                            <Text className="text-white text-xs font-bold">{item.unreadCount}</Text>
                        </View>
                    )}
                </View>
            </View>
        </TouchableOpacity>
    );
    const [selectedCategory, setSelectedCategory] = useState(CATEGORIES[0].id);


    const renderCategoryButton = ({ item }: { item: (typeof CATEGORIES)[number] }) => {
        const isActive = item.id === selectedCategory;
        const buttonText = item.count > 0 ? `${item.label} ${item.count}` : item.label;

        return (
            <TouchableOpacity
                onPress={() => setSelectedCategory(item.id)}
                className='px-5 py-3 rounded-full mx-2 shadow-sm bg-white dark:bg-gray-700 border-2'
                style={{
                    borderColor: '#32839c',
                    marginLeft: 4
                }}
            >
                <Text className=' text-base font-semibold text-[#32839c] dark:text-white'>
                    {buttonText}
                </Text>
            </TouchableOpacity>
        );
    };

    useEffect(() => {
        if (chatList !== undefined && chatList !== null) {
            const timeout = setTimeout(() => setLoading(false), 700);
            return () => clearTimeout(timeout);
        }
    }, [chatList]);

    return (
        <SafeAreaView className="flex-1 bg-white dark:bg-gray-900 p-0" edges={['right', 'bottom', 'left']}>
            <StatusBar style="auto" translucent backgroundColor="transparent" />

            <View className="bg-[#32839c] dark:bg-gray-800 items-center justify-center p-4 pb-7">
                <View className="items-center flex-row border-gray-300 dark:border-gray-600 border-2 bg-white/90 dark:bg-gray-700/90 backdrop-blur-md mt-4 rounded-2xl px-4 h-12 w-full ">
                    <Ionicons name="search" size={20} color="#667eea" />
                    <TextInput className="flex-1 text-base font-medium ps-2 h-full text-gray-900 dark:text-white"
                        placeholder="Search"
                        value={search}
                        onChangeText={(text) => setSearch(text)}
                        placeholderTextColor="#9ca3af"
                    />
                </View>
            </View>

            <View className="mt-4 w-full h-12">
                <FlatList
                    data={CATEGORIES}
                    renderItem={({ item }) => renderCategoryButton({ item })}
                    keyExtractor={(item) => item.id}
                    horizontal
                    showsHorizontalScrollIndicator={false}
                    contentContainerStyle={{ paddingHorizontal: 0 }}
                />
            </View>

            {
                loading ? (
                    <View className="flex-1 justify-center items-center">
                        <ActivityIndicator size="large" color="#32839c" />
                        <Text className="mt-2 text-gray-500 dark:text-gray-400">Loading chats...</Text>
                    </View>
                ) : (
                    <View className="mt-2">
                        <FlatList
                            data={filteredChats}
                            contentContainerStyle={{ paddingBottom: 20 }}
                            renderItem={renderItem}
                            keyExtractor={(item, index) => item.friendId?.toString() || index.toString()}
                            showsVerticalScrollIndicator={false}

                        />
                    </View>
                )
            }
            <TouchableOpacity className="absolute bottom-10 right-8 w-16 h-16 rounded-2xl justify-center items-center shadow-2xl"
                onPress={() => {
                    navigation.navigate("NewChatScreen");
                }}
            >
                <LinearGradient
                    colors={['#00B4DB', '#0083B0']}
                    start={{ x: 0, y: 0 }}
                    end={{ x: 1, y: 1 }}
                    style={{
                        width: '100%',
                        height: '100%',
                        borderRadius: 16,
                        justifyContent: 'center',
                        alignItems: 'center'
                    }}
                >
                    <Ionicons name="add" size={26} color="white" />
                </LinearGradient>
            </TouchableOpacity>
        </SafeAreaView>
    );
}