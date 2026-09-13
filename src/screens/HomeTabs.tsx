import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import { Text } from "react-native";
import ChatsScreen from "./ChatScreen";
import Ionicons from "@expo/vector-icons/Ionicons";
import StatusScreen from "./StatusScreen";
import CallsScreen from "./CallsScreen";
import SettingScreen from "./SettingScreen";

const Tabs = createBottomTabNavigator();

export default function HomeTabs() {
  return (
    <Tabs.Navigator
      screenOptions={({ route }) => ({
        // ✅ Icon logic
        tabBarIcon: ({ focused, color, size }) => {
          let iconName = "";

          if (route.name === "CHATS") {
            iconName = focused ? "chatbubbles" : "chatbubbles-outline";
          } else if (route.name === "STATUS") {
            iconName = focused ? "aperture-outline" : "radio-button-on-outline";
          } else if (route.name === "CALLS") {
            iconName = focused ? "call" : "call-outline";
          } else if (route.name === "SETTINGS") {
            iconName = focused ? "cog" : "cog-outline";
          }

          return <Ionicons name={iconName as any} size={30} color={color} />;
        },

        tabBarLabel: ({ focused, color }) => {
          let label = "";
          switch (route.name) {
            case "CHATS":
              label = focused ? "Messages" : "Chats";
              break;
            case "STATUS":
              label = focused ? "Stories" : "Status";
              break;
            case "CALLS":
              label = focused ? "Recent" : "Calls";
              break;
            case "SETTINGS":
              label = focused ? "Profile" : "Settings";
              break;
          }

          return (
            <Text style={{ color, fontSize: 11, fontWeight: "700", marginTop: 4 }}>
              {label}
            </Text>
          );
        },

        tabBarActiveTintColor: "#32839c",
        tabBarInactiveTintColor: "#71717a",
        tabBarStyle: {
          height: 90,
          backgroundColor: "#e0f2fe",
          paddingTop: 9,
        },
      })}
    >
      <Tabs.Screen name="CHATS" component={ChatsScreen} options={{ headerShown: false }} />
      <Tabs.Screen name="STATUS" component={StatusScreen} options={{ headerShown: false }}/>
      <Tabs.Screen name="CALLS" component={CallsScreen} options={{ headerShown: false }}/>
      <Tabs.Screen name="SETTINGS" component={SettingScreen} />
    </Tabs.Navigator>
  );
}
