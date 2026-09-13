import { NativeStackScreenProps } from "@react-navigation/native-stack";
import { RootStack } from "../../App";
import { View, Text, FlatList, TextInput, TouchableOpacity, Image, KeyboardAvoidingView, Platform } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { StatusBar } from "expo-status-bar";
import { LinearGradient } from "expo-linear-gradient";
import Ionicons from '@expo/vector-icons/Ionicons';
import React, { useLayoutEffect, useState } from "react";
import { useSingleChat } from "../socket/UseSingleChat";
import { Chat } from "../socket/chat";
import { formatChatTime } from "../util/DateFormatter";
import { useSendChat } from "../socket/UseSendChat";

type SingleChatScreenProps = NativeStackScreenProps<RootStack, "SingleChatScreen">;

export default function SingleChatScreen({ route, navigation }: SingleChatScreenProps) {

    const { chatId, friendName, lastSeenTime, profileImage } = route.params;

    const singleChat = useSingleChat(chatId); //friendId == chatId 
    const messages = singleChat.messages;
    const friend = singleChat.friend;

    const [input, setInput] = useState("");
    const sendMessage = useSendChat();

    useLayoutEffect(() => {
        navigation.setOptions({
            headerLeft: () => (
                <View className="flex-row items-center pb-6">
                    <TouchableOpacity
                        onPress={() => navigation.goBack()}
                        className="mr-3"
                    >
                        <Ionicons name="arrow-back" size={24} color="white" />
                    </TouchableOpacity>
                    <Image
                        source={{ uri: profileImage }}
                        className="h-10 w-10 rounded-full mr-3 bg-[#8AD0E6]"
                    />
                    <View className="space-y-2">
                        <Text className="text-white text-lg font-semibold">{friend ? friend.name : friendName}</Text>
                        <Text className="text-gray-100 mx-1 text-sm">
                            {friend?.status === "ONLINE"
                                ? "Online"
                                : `Last seen ${formatChatTime(friend?.updatedAt ?? "")}`}
                        </Text>
                    </View>
                </View>
            ),
            title: "",
            headerRight: () => (
                <View className="flex-row space-x-6 p-2">
                    <TouchableOpacity className="mr-4">
                        <Ionicons name="videocam-outline" size={25} color="white" />
                    </TouchableOpacity>
                    <TouchableOpacity className="mr-3">
                        <Ionicons name="call-outline" size={21} color="white" />
                    </TouchableOpacity>
                    <TouchableOpacity>
                        <Ionicons name="ellipsis-vertical" size={22} color="white" />
                    </TouchableOpacity>
                </View>
            ),
            headerStyle: { backgroundColor: "#32839c" },
        });
    }, [navigation, friend]);


    const renderItem = ({ item }: { item: Chat }) => {

        const isMe = item.from.id !== chatId;

        return (
            <View className={`flex-row mb-4 ${isMe ? 'justify-end' : 'justify-start'}`}>
                {!isMe && (
                    <Image
                        source={{ uri: profileImage }}
                        className="h-8 w-8 rounded-full mr-2 mt-1"
                    />
                )}

                <View className={`max-w-[75%] ${isMe ? 'items-end' : 'items-start'}`}>
                    <View
                        className={`px-4 py-3 rounded-2xl ${isMe
                            ? 'bg-[#32839c] rounded-br-md'
                            : 'bg-gray-200 rounded-bl-md'
                            }`}
                    >
                        <Text className={`text-base ${isMe ? 'text-white' : 'text-gray-900'}`}>
                            {item.message}
                        </Text>
                    </View>

                    <View className="flex-row items-center mt-1">
                        <Text className="text-xs text-gray-500 mr-1">
                            {formatChatTime(item.createdAt)}
                        </Text>
                        {isMe && item.status && (
                            <Ionicons
                                name={
                                    item.status === "READ" ? "checkmark-done" :
                                        item.status === "DELIVERED" ? "checkmark-done" : "checkmark"
                                }
                                size={12}
                                color={item.status === "READ" ? "#0ea5e9" : "#9ca3af"}
                            />
                        )}
                    </View>
                </View>

                {isMe && (
                    <Image
                        source={require("../../assets/avatar/avatar8.png")}
                        className="h-8 w-8 rounded-full ml-2 mt-1"
                    />
                )}
            </View>
        );
    };

    const handleSendChat = () => {
        if (!input.trim()) {
            return;
        }
        sendMessage(chatId, input);
        setInput("");
    };

    return (
        <KeyboardAvoidingView
            className="flex-1 bg-white"
            behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
            keyboardVerticalOffset={Platform.OS === 'ios' ? 60 : 100}
        >
            <SafeAreaView className="flex-1 bg-[#f1f5f9]" edges={['right', 'bottom', 'left']}>
                <StatusBar style="light" translucent backgroundColor="transparent" />

                <View className="flex-1 px-4">
                    <FlatList
                        data={messages}
                        inverted
                        renderItem={renderItem}
                        keyExtractor={(_, index) => index.toString()}
                        showsVerticalScrollIndicator={false}
                        contentContainerStyle={{ paddingTop: 16, paddingBottom: 20 }}
                    />
                </View>

                <View className="border-t border-gray-200 bg-white px-4 py-3">
                    <View className="flex-row items-center space-x-3">
                        <TouchableOpacity className="p-2">
                            <Ionicons name="add" size={24} color="#32839c" />
                        </TouchableOpacity>

                        <View className="flex-1 flex-row items-center bg-gray-100 rounded-full px-4 py-2">
                            <TextInput
                                className="flex-1 text-base"
                                placeholder="Type a message..."
                                value={input}
                                onChangeText={setInput}
                                placeholderTextColor="#9ca3af"
                                multiline
                                maxLength={1000}
                            />
                            <TouchableOpacity className="ml-2">
                                <Ionicons name="happy-outline" size={20} color="#9ca3af" />
                            </TouchableOpacity>
                        </View>

                        <TouchableOpacity
                            onPress={handleSendChat}
                            className="w-10 h-10 rounded-full justify-center items-center"
                        >
                            <LinearGradient
                                colors={['#00B4DB', '#0083B0']}
                                start={{ x: 0, y: 0 }}
                                end={{ x: 1, y: 1 }}
                                style={{
                                    width: '100%',
                                    height: '100%',
                                    borderRadius: 20,
                                    justifyContent: 'center',
                                    alignItems: 'center'
                                }}
                            >
                                <Ionicons name="send" size={18} color="white" />
                            </LinearGradient>
                        </TouchableOpacity>
                    </View>
                </View>

            </SafeAreaView>
        </KeyboardAvoidingView>
    );
}