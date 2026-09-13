import React, { useContext, useState } from 'react';
import { Text, TouchableOpacity, View, ScrollView, TextInput, Image, Modal } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { StatusBar } from "react-native";
import { useNavigation } from "@react-navigation/native";
import { useLayoutEffect } from "react";
import { NativeStackNavigationProp } from "@react-navigation/native-stack";
import { Ionicons } from '@expo/vector-icons';
import { ThemeOption, useTheme } from "../theme/ThemeProvider";
import { useUserRegistration } from "../components/UserContext";
import { RootStack } from "../../App";
import { AuthContext } from '../components/AuthProvider';

type SettingScreenProp = NativeStackNavigationProp<RootStack, "SettingScreen">;

interface SettingItem {
  id: string;
  title: string;
  icon: keyof typeof Ionicons.glyphMap;
  onPress?: () => void;
}



const SettingItem: React.FC<{ item: SettingItem }> = ({ item }) => {
  return (
    <TouchableOpacity className="flex-row items-center py-4 px-4" onPress={item.onPress}>
      <Ionicons name={item.icon} size={24} color="#6B7280" />
      <Text className="flex-1 text-black dark:text-white text-base ml-4">
        {item.title}
      </Text>
      <Ionicons name="chevron-forward" size={20} color="#9CA3AF" />
    </TouchableOpacity>
  );
};

export default function SettingScreen() {
  const navigation = useNavigation<SettingScreenProp>();
  const { preference, setPreference } = useTheme();
  const { userData } = useUserRegistration();
  const [showThemeModal, setShowThemeModal] = useState(false);
  const auth = useContext(AuthContext);

  const options: { value: ThemeOption; label: string; icon: keyof typeof Ionicons.glyphMap; color: string }[] = [
    { value: 'light', label: 'Light', icon: 'sunny-outline', color: '#F59E0B' },
    { value: 'dark', label: 'Dark', icon: 'moon-outline', color: '#6B7280' },
    { value: 'system', label: 'System', icon: 'phone-portrait-outline', color: '#6366F1' },
  ];

  const handleThemeChange = () => {
    setShowThemeModal(true);
  };

  const selectTheme = async (theme: ThemeOption) => {
    try {
      await setPreference(theme);
      
      setShowThemeModal(false);
    } catch (error) {
      console.error('Failed to change theme:', error);
    }
  };

  const handleLogout = () => {
    if (auth) auth.signOut();
  };

  const settingsData: SettingItem[] = [
    {
      id: '1',
      title: 'Change Theme',
      icon: 'color-palette-outline',
      onPress: handleThemeChange
    },
    {
      id: '2',
      title: 'Logout',
      icon: 'log-out-outline',
      onPress: handleLogout
    },
  ];

  useLayoutEffect(() => {
    navigation.setOptions({

      headerShown: false,
    });
  }, [navigation]);

  return (
    <SafeAreaView className="flex-1 bg-gray-100 dark:bg-black" edges={["top", "right", "bottom", "left"]}>
      <StatusBar hidden={false} />

      <ScrollView className="flex-1">
        <View className="px-6 py-6">
          <Text className="text-black dark:text-white text-3xl font-bold mb-4">
            Settings
          </Text>
        </View>

        

        <View className="bg-white dark:bg-[#171717] mx-4 rounded-lg mb-6">
          {settingsData.map((item, index) => (
            <View key={item.id}>
              <SettingItem item={item} />
              {index < settingsData.length - 1 && (
                <View className="h-px bg-gray-200 dark:bg-gray-700 ml-14" />
              )}
            </View>
          ))}
        </View>
      </ScrollView>

      <Modal
        visible={showThemeModal}
        transparent={true}
        animationType="fade"
        onRequestClose={() => setShowThemeModal(false)}
      >
        <View className="flex-1 bg-black/50 justify-center items-center">
          <View className="bg-white dark:bg-[#171717] rounded-lg mx-8 p-6 w-80">
            <Text className="text-black dark:text-white text-xl font-semibold text-center mb-6">
              Choose Theme
            </Text>

            {options.map((option, index) => (
              <TouchableOpacity
                key={option.value}
                className={`flex-row items-center p-4 rounded-lg ${index === options.length - 1 ? 'mb-6' : 'mb-3'
                  } ${preference === option.value ? 'bg-blue-100 dark:bg-blue-900' : 'bg-gray-100 dark:bg-gray-700'}`}
                onPress={() => selectTheme(option.value)}
              >
                <Ionicons name={option.icon} size={24} color={option.color} />
                <Text className="flex-1 text-black dark:text-white text-base font-medium ml-4">
                  {option.label}
                </Text>
                {preference === option.value && (
                  <Ionicons name="checkmark" size={20} color="#3B82F6" />
                )}
              </TouchableOpacity>
            ))}

            <TouchableOpacity
              className="bg-gray-200 dark:bg-gray-700 rounded-lg py-3"
              onPress={() => setShowThemeModal(false)}
            >
              <Text className="text-black dark:text-white text-base font-medium text-center">
                Cancel
              </Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
    </SafeAreaView>
  );
}
