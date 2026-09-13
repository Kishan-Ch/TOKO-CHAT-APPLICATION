import React from 'react';
import { View, Text, ScrollView, TouchableOpacity, Image } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { SafeAreaView } from 'react-native-safe-area-context';

interface CallItem {
    id: string;
    name: string;
    avatar: any;
    type: 'outgoing' | 'missed' | 'incoming';
    time: string;
    count?: number;
}

const callsData: CallItem[] = [
    {
        id: '1',
        name: 'Lakshan',
        avatar: require("../../assets/avatar/avatar3.png"),
        type: 'outgoing',
        time: '10:32'
    },
    {
        id: '2',
        name: 'Pasindu',
        avatar:require("../../assets/avatar/avatar8.png"),
        type: 'missed',
        time: '10:19'
    },
    {
        id: '3',
        name: 'Sasindu',
        avatar: require("../../assets/avatar/avatar7.png"),
        type: 'missed',
        time: '10:16'
    },
    {
        id: '4',
        name: 'John',
        avatar: require('../../assets/user.jpeg'),
        type: 'outgoing',
        time: '10:13',
        count: 2
    },
    {
        id: '5',
        name: 'Thushara',
        avatar: require("../../assets/avatar/avatar4.png"),
        type: 'outgoing',
        time: '10:09'
    },
    {
        id: '6',
        name: 'Callisto Software Solution',
        avatar: require("../../assets/avatar/avatar2.png"),
        type: 'missed',
        time: '10:07'
    },
];

const CallItem: React.FC<{ item: CallItem }> = ({ item }) => {
    const getCallIcon = () => {
        switch (item.type) {
            case 'outgoing':
                return <Ionicons name="call-outline" size={16} color="#9CA3AF" />;
            case 'missed':
                return <Ionicons name="call-outline" size={16} color="#EF4444" />;
            case 'incoming':
                return <Ionicons name="call-outline" size={16} color="#10B981" />;
            default:
                return <Ionicons name="call-outline" size={16} color="#9CA3AF" />;
        }
    };

    const getCallTypeText = () => {
        switch (item.type) {
            case 'outgoing':
                return 'Outgoing';
            case 'missed':
                return 'Missed';
            case 'incoming':
                return 'Incoming';
            default:
                return 'Unknown';
        }
    };

    return (
        <TouchableOpacity className="flex-row items-center py-3 px-4">
            <View className="relative">
                <Image
                    source={item.avatar}
                    className="w-12 h-12 rounded-full"
                />
            </View>

            <View className="flex-1 ml-3">
                <Text className={`text-base font-medium ${item.type === 'missed' ? 'text-red-400' : 'text-gray-800'}`}>
                    {item.name} {item.count ? `(${item.count})` : ''}
                </Text>
                <View className="flex-row items-center mt-1">
                    {getCallIcon()}
                    <Text className="text-gray-800 text-sm ml-1">
                        {getCallTypeText()}
                    </Text>
                </View>
            </View>

            <View className="items-end">
                <Text className="text-gray-600 text-sm mb-1">
                    {item.time}
                </Text>
                <TouchableOpacity>
                    <Ionicons name="information-circle-outline" size={20} color="#9CA3AF" />
                </TouchableOpacity>
            </View>
        </TouchableOpacity>
    );
};

export default function CallsScreen() {
    return (
        <SafeAreaView className="flex-1 bg-white">
            <View className="flex-row items-center justify-between px-4 py-4 pt-12">
                <TouchableOpacity>
                    <Ionicons name="ellipsis-horizontal" size={24} color="white" />
                </TouchableOpacity>

                <Text className="text-black text-xl font-semibold">
                    Calls
                </Text>

                <TouchableOpacity className="bg-green-500 rounded-full p-2">
                    <Ionicons name="add" size={21} color="white" />
                </TouchableOpacity>
            </View>

            <View className="px-4 py-2">
                <Text className="text-balck text-lg font-semibold">
                    Recent
                </Text>
            </View>

            <ScrollView className="flex-1">
                {callsData.map((item) => (
                    <CallItem key={item.id} item={item} />
                ))}
            </ScrollView>
        </SafeAreaView>
    );
}

