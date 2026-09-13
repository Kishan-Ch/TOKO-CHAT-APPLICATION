import { NativeStackNavigationProp } from "@react-navigation/native-stack";
import { Image, KeyboardAvoidingView, Platform, Pressable, StatusBar, StyleSheet, Text, TextInput, TouchableOpacity, View } from "react-native";
import { RootStack } from "../../App";
import { SafeAreaView } from "react-native-safe-area-context";
import { useTheme } from "../theme/ThemeProvider";
import { useNavigation } from "@react-navigation/native";
import { useState } from "react";
import Ionicons from '@expo/vector-icons/Ionicons';
import CountryPicker, { Country, CountryCode } from 'react-native-country-picker-modal';
import { useUserRegistration } from "../components/UserContext";
import { validateCountryCode, validateName, validatePhoneNo, } from "../util/Validation";
import { ALERT_TYPE, Toast } from "react-native-alert-notification";

type ContactScreenProps = NativeStackNavigationProp<RootStack, "ContactScreen">;


export default function ContactScreen() {
  const navigation = useNavigation<ContactScreenProps>();

  const { userData, setUserData } = useUserRegistration();

  const [countryCode, setCountryCode] = useState<CountryCode>("LK"); // Default country code
  const [country, setCountry] = useState<Country | null>(null);
  const [show, setShow] = useState<boolean>(false);

  const [callingCode, setCallingCode] = useState("+94");
  const [phoneNo, setPhoneNo] = useState("");



  return (
    <SafeAreaView className="flex-1 bg-[#32839c] justify-center items-center">
      <KeyboardAvoidingView
        behavior={Platform.OS === "ios" ? "padding" : "height"}
        keyboardVerticalOffset={Platform.OS === "ios" ? 300 : 500}
      >
        <View className="flex-1 px-5 mt-9">
          <View className="justify-center items-center mb-4">
            <Image
              source={require("../../assets/logo4.png")}
              style={{ height: 190, width: 190 }}
            />

          </View>

          <View className=" items-center justify-center mb-3">
            <Text className="text-white text-5xl font-bold">Your Phone</Text>
            <Text className="text-white opacity-70 text-center text-base mx-4 leading-5 mt-4">Please confirm your country code and enter your phonne number.</Text>
          </View>

          <Pressable
            className="flex-row mt-3 justify-between text-white px-3 items-center py-3 border-b border-gray-300"
            onPress={() => {
              setShow(true);
            }}
          >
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
                setUserData((previous) => ({
                  ...previous,
                  countryCode: countryCode ? countryCode : "+" + String(c.callingCode),
                }));
              }}

            />
            <Ionicons name="caret-down" size={18} color="white" />
          </Pressable>

          <View className="flex-row items-center py-3 border-b border-gray-300 mb-6">
            <TextInput
              className="text-lg mx-3 text-white  mr-2 w-[12%]"
              placeholder="+94"
              editable={false}
              placeholderTextColor="#cbd5e1"
              value={country ? `+${country.callingCode}` : callingCode}
              onChangeText={(text) => {
                setCallingCode(text);
              }}
            />
            <TextInput
              className="flex-1 text-lg mx-3 text-white"
              placeholder="77 #### ###"
              inputMode="tel"
              placeholderTextColor="#cbd5e1"
              value={phoneNo}
              onChangeText={(text) => {
                setPhoneNo(text);
              }}
            />
          </View>

          <TouchableOpacity
            className="rounded-full py-4 items-center mx-8 mb-4 bg-cyan-100 mt-4"
            onPress={() => {
              const validCountryCode = validateCountryCode(callingCode);
              const validPhoneNo = validatePhoneNo(phoneNo);

              if (validCountryCode) {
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
                setUserData((previous) => ({
                  ...previous,
                  countryCode: country ? `+${country.callingCode}` : callingCode,
                  contactNo: phoneNo,
                }));
                navigation.navigate("SignUpScreen");
              }
              

            }}
          >
            <Text className="text-lg text-[#32839c] font-bold">
              Continue
            </Text>
          </TouchableOpacity>
        </View>

      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}