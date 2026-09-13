import React from 'react';
import { View, Text, ScrollView, TouchableOpacity, Image } from 'react-native';
import { Ionicons } from '@expo/vector-icons';


export default function StatusScreen() {
    return (
        <View className="flex-1 bg-white">
            <View className="flex-row items-center justify-between px-4 py-4 pt-12">
                <TouchableOpacity>
                    <Ionicons name="ellipsis-horizontal" size={24} color="black" />
                </TouchableOpacity>

                <Text className="text-black text-xl font-semibold">
                    Status
                </Text>

                <View className="w-6" />
            </View>

            <ScrollView className="flex-1">
                <View className="px-4 py-2">
                    <TouchableOpacity className="flex-row items-center py-3">
                        <View className="relative">
                            <View className="w-14 h-14 rounded-full">
                                <Image
                                    source={require('../../assets/user.jpeg')}
                                    className="w-full h-full rounded-full"
                                />
                                <View className="absolute -bottom-1 -right-1 bg-green-500 rounded-full p-1">
                                    <Ionicons name="add" size={16} color="white" />
                                </View>
                            </View>
                        </View>

                        <View className="flex-1 ml-3">
                            <Text className="text-black text-base font-medium">
                                Add status
                            </Text>
                            <Text className="text-gray-500 text-sm mt-1">
                                Disappears after 24 hours
                            </Text>
                        </View>

                        <View className="flex-row items-center space-x-3">
                            <TouchableOpacity>
                                <Ionicons name="camera-outline" size={22} color="gray"  className='mr-3'/>
                            </TouchableOpacity>
                            <TouchableOpacity >
                                <Ionicons name="pencil-outline" size={22} color="gray"/>
                            </TouchableOpacity>
                        </View>
                    </TouchableOpacity>
                </View>

                <View className="px-4 py-4">
                    <Text className="text-gray-500 text-base font-medium mb-2">
                        Recent updates
                    </Text>

                </View>
            </ScrollView>
        </View>
    );
}