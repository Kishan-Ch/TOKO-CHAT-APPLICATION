import { FlatList, Image, Platform, StyleSheet, Text, TextInput, TouchableOpacity, View } from "react-native";
import { useLayoutEffect, useState, useEffect } from "react";
import Ionicons from '@expo/vector-icons/Ionicons';
import { SafeAreaView } from "react-native-safe-area-context";
import { User } from "../socket/chat";
import { NativeStackNavigationProp } from "@react-navigation/native-stack";
import { RootStack } from "../../App";
import { useNavigation, useFocusEffect } from "@react-navigation/native";
import FontAwesome from '@expo/vector-icons/FontAwesome';
import { useUserList } from "../socket/UseUserList";
import { useCallback } from "react";

type NewChatScreenProps = NativeStackNavigationProp<RootStack, "NewChatScreen">;


export default function NewChatScreen() {
    const navigation = useNavigation<NewChatScreenProps>();

    const [search, setSearch] = useState('');
    const { users, refreshUsers } = useUserList();

    useLayoutEffect(() => {
        navigation.setOptions({
            title: "New Message",
            headerTitleAlign: "center",
            headerTitleStyle: {
                color: "#FFF",
                fontSize: 18,
                fontWeight: "600",
            },
            headerStyle: {
                backgroundColor: "#32839c",
            },
            headerTintColor: "#FFF",
        });
    }, [navigation, users]);

    // Refresh user list when screen comes into focus
    useFocusEffect(
        useCallback(() => {
            refreshUsers();
        }, [refreshUsers])
    );


    const filteredContacts = [...users].filter(user =>
        user.name.toLowerCase().includes(search.toLowerCase()) ||
        user.contactNo.toLowerCase().includes(search.toLowerCase())
    ).sort(
        (a, b) =>
            a.name.localeCompare(b.name)
    );

    const renderContactItem = ({ item }: any) => (
        <View className="bg-gray-100">
            <TouchableOpacity
                className="flex flex-row items-center py-4 px-4 border-y-hairline border-gray-200"
                onPress={() => {
                    navigation.replace("SingleChatScreen", {
                        chatId: item.id,
                        friendName: item.name,
                        lastSeenTime: item.updatedAt,
                        profileImage: item.profileImage ? item.profileImage : `https://ui-avatars.com/api/?name=${item.name}&background=8AD0E6&color=262626`,
                    });
                }}
            >
                <View className="w-10 h-10 rounded-full bg-[#8AD0E6] flex items-center justify-center mr-4">
                    {item.profileImage ? (
                        <Image source={{ uri: item.profileImage }} className="h-11 w-11 rounded-3xl" />
                    ) : (
                        <Text className="text-base font-bold text-white">
                            {item.name
                                ? item.name.split(" ").map((n: string) => n.charAt(0)).join("").toUpperCase() : ""}
                        </Text>
                    )}
                </View>

                <View className="flex-1 flex-col">
                    <Text className="text-base font-medium text-gray-800">{item.name}</Text>
                    <Text className="text-sm text-gray-500">{item.countryCode} {item.contactNo}</Text>
                </View>

                <FontAwesome name="send" size={16} color="#32839c" className="mr-2" />

            </TouchableOpacity>
        </View>
    );


    return (
        <SafeAreaView className="flex-1 bg-white" edges={["left", "right", "bottom"]}>
            <View className="flex flex-row items-center bg-gray-100 px-4 py-3 border-b border-gray-200">
                <Ionicons name="search" size={20} color="#666" className="mr-2.5" />
                <TextInput
                    className="flex-1 text-base h-7 p-0"
                    placeholder="Type name or number"
                    placeholderTextColor="#999"
                    value={search}
                    onChangeText={setSearch}
                />
            </View>
            <View className="p-3">
                <FlatList
                    data={filteredContacts}
                    renderItem={renderContactItem}
                    keyExtractor={(_, index) => index.toString()}
                    ListHeaderComponent={
                        <View>
                            <View className="bg-gray-100 rounded-2xl mb-2">
                                <TouchableOpacity
                                    className="flex flex-row items-center py-3 px-4 border-b border-gray-100"
                                    onPress={() => console.log('New group tapped')}
                                >
                                    <View className="w-10 h-10 rounded-full flex items-center justify-center mr-4">
                                        <Ionicons name="people-sharp" size={24} color="#32839c" />
                                    </View>
                                    <Text className="flex-1 text-base text-cyan-700">New group</Text>
                                </TouchableOpacity>

                                <TouchableOpacity
                                    className="flex flex-row items-center py-3 px-4 border-b border-gray-100"
                                    onPress={() => { navigation.navigate("NewContactScreen") }}
                                >
                                    <View className="w-10 h-10 rounded-full flex items-center justify-center mr-4">
                                        <Ionicons name="person-add-sharp" size={24} color="#32839c" />
                                    </View>
                                    <Text className="flex-1 text-base text-cyan-700">New contact</Text>
                                </TouchableOpacity>

                                <TouchableOpacity
                                    className="flex flex-row items-center py-3 px-4 border-b border-gray-100"
                                    onPress={() => console.log('New broadcast tapped')}
                                >
                                    <View className="w-10 h-10 rounded-full flex items-center justify-center mr-4">
                                        <Ionicons name="megaphone-sharp" size={24} color="#32839c" className="mr-1" />
                                    </View>
                                    <Text className="flex-1 text-base text-cyan-700">New broadcast</Text>
                                </TouchableOpacity>
                            </View>
                            <View className="flex-row justify-between items-center bg-white ">
                                <Text className="text-xs mt-4 font-bold text-gray-500 px-4 my-2 uppercase">TOKO CONTACTS   ({users.length})</Text>
                            </View>
                        </View>
                    }
                />
            </View>
        </SafeAreaView>
    );
}