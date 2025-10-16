import { ThemeToggle } from "@/components/theme-toggle";
import { useProfile } from "@/context/ProfileContext";
import { useTheme } from "@/context/ThemeContext";
import React from "react";
import {
  Alert,
  SafeAreaView,
  ScrollView,
  Text,
  TouchableOpacity,
  View,
} from "react-native";

export default function SettingsScreen() {
  const { isDark } = useTheme();
  const { resetProfile } = useProfile();

  const handleResetProfile = () => {
    Alert.alert(
      "Reset Profile",
      "Are you sure you want to reset your profile to default values?",
      [
        { text: "Cancel", style: "cancel" },
        {
          text: "Reset",
          style: "destructive",
          onPress: resetProfile,
        },
      ]
    );
  };

  const handleAboutApp = () => {
    Alert.alert(
      "About This App",
      "Multi-Screen Profile App\n\nBuilt with React Native, Expo Router, and NativeWind.\n\nFeatures:\n• Theme switching\n• Profile management\n• Form validation\n• Netflix-inspired UI",
      [{ text: "OK" }]
    );
  };

  return (
    <SafeAreaView className={`flex-1 ${isDark ? "bg-black" : "bg-gray-50"}`}>
      {/* Header */}
      <View
        className={`px-6 py-4 border-b ${
          isDark ? "border-gray-800 bg-black" : "border-gray-200 bg-white"
        }`}
      >
        <Text
          className={`text-2xl font-bold ${
            isDark ? "text-red-500" : "text-red-600"
          }`}
        >
          Settings
        </Text>
      </View>

      <ScrollView className="flex-1">
        {/* Appearance Section */}
        <View
          className={`mx-4 mt-6 p-6 rounded-2xl ${
            isDark
              ? "bg-gray-800 border border-gray-700"
              : "bg-white border border-gray-200"
          } shadow-lg`}
        >
          <Text
            className={`text-xl font-semibold mb-4 ${
              isDark ? "text-white" : "text-gray-900"
            }`}
          >
            Appearance
          </Text>
          <ThemeToggle />
        </View>

        {/* Account Section */}
        <View
          className={`mx-4 mt-4 p-6 rounded-2xl ${
            isDark
              ? "bg-gray-800 border border-gray-700"
              : "bg-white border border-gray-200"
          } shadow-lg`}
        >
          <Text
            className={`text-xl font-semibold mb-4 ${
              isDark ? "text-white" : "text-gray-900"
            }`}
          >
            Account
          </Text>

          <TouchableOpacity
            onPress={handleResetProfile}
            className={`py-4 px-4 rounded-lg mb-3 ${
              isDark
                ? "bg-red-600 active:bg-red-700"
                : "bg-red-500 active:bg-red-600"
            }`}
          >
            <Text className="text-white font-semibold text-center">
              Reset Profile
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            className={`py-3 px-4 rounded-lg border ${
              isDark
                ? "border-gray-600 active:bg-gray-700"
                : "border-gray-300 active:bg-gray-100"
            }`}
          >
            <Text
              className={`font-semibold text-center ${
                isDark ? "text-white" : "text-gray-900"
              }`}
            >
              Export Data
            </Text>
          </TouchableOpacity>
        </View>

        {/* App Section */}
        <View
          className={`mx-4 mt-4 p-6 rounded-2xl ${
            isDark
              ? "bg-gray-800 border border-gray-700"
              : "bg-white border border-gray-200"
          } shadow-lg`}
        >
          <Text
            className={`text-xl font-semibold mb-4 ${
              isDark ? "text-white" : "text-gray-900"
            }`}
          >
            App
          </Text>

          <TouchableOpacity
            onPress={handleAboutApp}
            className={`py-3 px-4 rounded-lg border mb-3 ${
              isDark
                ? "border-gray-600 active:bg-gray-700"
                : "border-gray-300 active:bg-gray-100"
            }`}
          >
            <Text
              className={`font-semibold text-center ${
                isDark ? "text-white" : "text-gray-900"
              }`}
            >
              About This App
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            className={`py-3 px-4 rounded-lg border ${
              isDark
                ? "border-gray-600 active:bg-gray-700"
                : "border-gray-300 active:bg-gray-100"
            }`}
          >
            <Text
              className={`font-semibold text-center ${
                isDark ? "text-white" : "text-gray-900"
              }`}
            >
              Privacy Policy
            </Text>
          </TouchableOpacity>
        </View>

        {/* Netflix Branding */}
        <View className="items-center py-8">
          <Text
            className={`text-lg font-bold ${
              isDark ? "text-red-500" : "text-red-600"
            }`}
          >
            Netflix
          </Text>
          <Text
            className={`text-sm ${isDark ? "text-gray-400" : "text-gray-500"}`}
          >
            Inspired UI Design
          </Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}
