import React, { useState, useLayoutEffect } from 'react';
import { useNavigation } from "@react-navigation/native";
import { NativeStackNavigationProp } from "@react-navigation/native-stack";
import { View, Text, TextInput, TouchableOpacity, Switch } from "react-native";
import { Ionicons } from '@expo/vector-icons';
import CountryPicker, { Country, CountryCode } from 'react-native-country-picker-modal';
import { RootStack } from "../../App";
import { validateCountryCode, validateName, validatePhoneNo } from '../util/Validation';
import { ALERT_TYPE, Toast } from 'react-native-alert-notification';
import { useSendNewContact } from '../socket/UseSendNewContact';

type NewContactScreenProps = NativeStackNavigationProp<RootStack, "NewContactScreen">;

export default function NewContactScreen() {
    const navigation = useNavigation<NewContactScreenProps>();
    const [fullName, setFullName] = useState('');
    const [phoneNo, setPhoneNo] = useState('');
    const [countryCode, setCountryCode] = useState<CountryCode>("LK");
    const [country, setCountry] = useState<Country | null>(null);
    const [show, setShow] = useState<boolean>(false);
    const [callingCode, setCallingCode] = useState('+94');

    const newContact = useSendNewContact(() => {
        navigation.goBack();
    });
    const sendNewContact = newContact.sendNewContact;
    const responseText = newContact.responseText;

    const sendData = () => {
        sendNewContact({
            id: 0,
            name: fullName,
            countryCode: callingCode,
            contactNo: phoneNo,
            createdAt: "",
            updatedAt: "",
            status: "",
            profileImage: "",
        });
        setFullName("");
        setCallingCode("+94");
        setPhoneNo("");
    };

    const handleCancel = () => {
        navigation.goBack();
    };

    useLayoutEffect(() => {
        navigation.setOptions({
            headerShown: true,
            headerStyle: {
                backgroundColor: 'white',
            },
            headerTitle: () => (
                <Text className="text-black text-lg font-semibold">
                    New contact
                </Text>
            ),
            headerLeft: () => (
                <TouchableOpacity onPress={handleCancel}>
                    <Text className="text-blue-500 text-base">Cancel</Text>
                </TouchableOpacity>
            ),
            headerTitleAlign: 'center',
        });
    }, [navigation]);

    return (
        <View className="flex-1 bg-gray-100">
            <View className="flex-1 px-4 py-6">
                <View className="bg-white rounded-lg mb-6">
                    <View className="px-4 py-4 border-b border-gray-200">
                        <TextInput
                            className="text-base text-black"
                            placeholder="Full name"
                            placeholderTextColor="#9CA3AF"
                            value={fullName}
                            onChangeText={setFullName}
                        />
                    </View>

                </View>

                <View className="bg-white rounded-lg mb-6">
                    <TouchableOpacity
                        className="px-4 py-4 border-b border-gray-200 flex-row items-center justify-between"
                        onPress={() => setShow(true)}
                    >
                        <Text className="text-black text-base font-medium">Country</Text>
                        <View className="flex-row items-center">
                            <CountryPicker
                                countryCode={countryCode}
                                withFilter
                                withFlag
                                withCountryNameButton
                                withCallingCode
                                visible={show}
                                onClose={() => {
                                    setShow(false)
                                }}
                                onSelect={(c) => {
                                    setCountryCode(c.cca2);
                                    setCountry(c);
                                    setShow(false);
                                }}
                            />
                            < Ionicons name="chevron-forward" size={16} color="#9CA3AF" />
                        </View>
                    </TouchableOpacity>

                    <View className="px-4 py-4 flex-row items-center">
                        <Text className="text-black text-base font-medium mr-4">Mobile</Text>
                        <TextInput
                            className="text-base mx-3  mr-2 w-[12%]"
                            placeholder="+94"
                            editable={false}
                            placeholderTextColor="#cbd5e1"
                            value={country ? `+${country.callingCode}` : callingCode}
                            onChangeText={(text) => {
                                setCallingCode(text);
                            }}
                        />
                        <TextInput
                            className="flex-1 text-base text-black "
                            placeholder="Phone"
                            placeholderTextColor="#9CA3AF"
                            value={phoneNo}
                            onChangeText={setPhoneNo}
                            keyboardType="phone-pad"
                        />
                    </View>
                </View>

                <TouchableOpacity
                    className="bg-[#32839c] rounded-lg px-4 py-4 mb-6"
                    onPress={() => {
                        let validName = validateName(fullName);
                        const validCountryCode = validateCountryCode(callingCode);
                        const validPhoneNo = validatePhoneNo(phoneNo);

                        if (validName) {
                            Toast.show({
                                type: ALERT_TYPE.WARNING,
                                title: "WARNING",
                                textBody: validName,
                            });
                        } else if (validCountryCode) {
                            Toast.show({
                                type: ALERT_TYPE.WARNING,
                                title: "WARNING",
                                textBody: validCountryCode,
                            });
                        } else if (validPhoneNo) {
                            Toast.show({
                                type: ALERT_TYPE.WARNING,
                                title: "WARNING",
                                textBody: validPhoneNo,
                            });
                        } else {
                            sendData();
                        }


                    }}
                >
                    <Text className="text-white text-center text-base font-semibold">
                        Done
                    </Text>
                </TouchableOpacity>
            </View>
        </View>
    );
}