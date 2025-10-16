import { ProfileCard } from "@/components/profile-card";
import { useProfile } from "@/context/ProfileContext";
import { useTheme } from "@/context/ThemeContext";
import { useRouter } from "expo-router";
import React from "react";
import {
  SafeAreaView,
  ScrollView,
  Text,
  TouchableOpacity,
  View,
} from "react-native";

export default function HomeScreen() {
  const { isDark } = useTheme();
  const { profile } = useProfile();
  const router = useRouter();

  const handleViewProfile = () => {
    router.push("/(tabs)/profile");
  };

  const handleEditProfile = () => {
    router.push("/edit-profile");
  };

  return (
    <SafeAreaView className={`flex-1 ${isDark ? "bg-black" : "bg-gray-50"}`}>
      <ScrollView className="flex-1">
        {/* Netflix-style Header */}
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
            Netflix
          </Text>
        </View>

        {/* Welcome Section */}
        <View className="px-6 py-8">
          <View className="flex-row items-center justify-between mb-4">
            <View className="flex-1">
              <Text
                className={`text-3xl font-bold mb-2 ${
                  isDark ? "text-white" : "text-gray-900"
                }`}
              >
                Welcome back, {profile.name.split(" ")[0]}!
              </Text>
              <Text
                className={`text-lg ${isDark ? "text-gray-300" : "text-gray-600"}`}
              >
                Ready to continue your journey?
              </Text>
            </View>
            <View
              className={`w-12 h-12 rounded-full ${
                isDark ? "bg-red-600" : "bg-red-500"
              } items-center justify-center`}
            >
              <Text className="text-white text-lg font-bold">
                {profile.name.charAt(0).toUpperCase()}
              </Text>
            </View>
          </View>

          {/* Status Badge */}
          <View className="flex-row items-center">
            <View className="w-2 h-2 bg-green-500 rounded-full mr-2" />
            <Text
              className={`text-sm ${
                isDark ? "text-gray-400" : "text-gray-500"
              }`}
            >
              Online • Last active 2 minutes ago
            </Text>
          </View>
        </View>

        {/* Profile Preview Card */}
        <View className="px-6 mb-8">
          <Text
            className={`text-xl font-semibold mb-4 ${
              isDark ? "text-white" : "text-gray-900"
            }`}
          >
            Your Profile
          </Text>
          <ProfileCard onEditPress={handleEditProfile} showEditButton={false} />
        </View>

        {/* Action Buttons */}
        <View className="px-6 mb-8">
          <TouchableOpacity
            onPress={handleViewProfile}
            className={`py-4 px-6 rounded-lg mb-4 ${
              isDark
                ? "bg-red-600 active:bg-red-700"
                : "bg-red-500 active:bg-red-600"
            }`}
          >
            <Text className="text-white font-semibold text-center text-lg">
              View Full Profile
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            onPress={() => router.push("/(tabs)/settings")}
            className={`py-3 px-6 rounded-lg border ${
              isDark
                ? "border-gray-600 active:bg-gray-800"
                : "border-gray-300 active:bg-gray-100"
            }`}
          >
            <Text
              className={`font-semibold text-center ${
                isDark ? "text-white" : "text-gray-900"
              }`}
            >
              Settings
            </Text>
          </TouchableOpacity>
        </View>

        {/* Recent Activity Section */}
        <View className="px-6 mb-8">
          <Text
            className={`text-xl font-semibold mb-4 ${
              isDark ? "text-white" : "text-gray-900"
            }`}
          >
            Recent Activity
          </Text>
          <ScrollView horizontal showsHorizontalScrollIndicator={false}>
            {[
              { title: "Profile Updated", time: "2 hours ago", icon: "✏️" },
              { title: "Settings Changed", time: "1 day ago", icon: "⚙️" },
              { title: "Theme Switched", time: "2 days ago", icon: "🌙" },
              { title: "Bio Edited", time: "3 days ago", icon: "📝" },
            ].map((activity, index) => (
              <View
                key={index}
                className={`w-40 h-24 rounded-lg mr-3 p-3 justify-between ${
                  isDark
                    ? "bg-gray-800 border border-gray-700"
                    : "bg-white border border-gray-200"
                } shadow-sm`}
              >
                <Text className="text-lg">{activity.icon}</Text>
                <View>
                  <Text
                    className={`text-xs font-medium ${
                      isDark ? "text-white" : "text-gray-900"
                    }`}
                    numberOfLines={1}
                  >
                    {activity.title}
                  </Text>
                  <Text
                    className={`text-xs ${
                      isDark ? "text-gray-400" : "text-gray-500"
                    }`}
                  >
                    {activity.time}
                  </Text>
                </View>
              </View>
            ))}
          </ScrollView>
        </View>

        {/* Achievements Section */}
        <View className="px-6 mb-8">
          <Text
            className={`text-xl font-semibold mb-4 ${
              isDark ? "text-white" : "text-gray-900"
            }`}
          >
            Achievements
          </Text>
          <ScrollView horizontal showsHorizontalScrollIndicator={false}>
            {[
              { title: "First Login", icon: "🎯", unlocked: true },
              { title: "Profile Complete", icon: "✅", unlocked: true },
              { title: "Theme Explorer", icon: "🎨", unlocked: true },
              { title: "Settings Master", icon: "⚡", unlocked: false },
              { title: "Social Butterfly", icon: "🦋", unlocked: false },
            ].map((achievement, index) => (
              <View
                key={index}
                className={`w-32 h-28 rounded-lg mr-3 p-3 items-center justify-center ${
                  achievement.unlocked
                    ? isDark
                      ? "bg-gradient-to-br from-yellow-600 to-orange-600"
                      : "bg-gradient-to-br from-yellow-400 to-orange-400"
                    : isDark
                      ? "bg-gray-800 border border-gray-700"
                      : "bg-gray-100 border border-gray-300"
                } shadow-sm`}
              >
                <Text
                  className={`text-2xl mb-2 ${
                    achievement.unlocked ? "" : "opacity-50"
                  }`}
                >
                  {achievement.icon}
                </Text>
                <Text
                  className={`text-xs font-medium text-center ${
                    achievement.unlocked
                      ? "text-white"
                      : isDark
                        ? "text-gray-400"
                        : "text-gray-500"
                  }`}
                  numberOfLines={2}
                >
                  {achievement.title}
                </Text>
                {achievement.unlocked && (
                  <View className="absolute top-1 right-1">
                    <Text className="text-xs">✨</Text>
                  </View>
                )}
              </View>
            ))}
          </ScrollView>
        </View>

        {/* Quick Stats Section */}
        <View className="px-6 mb-8">
          <Text
            className={`text-xl font-semibold mb-4 ${
              isDark ? "text-white" : "text-gray-900"
            }`}
          >
            Quick Stats
          </Text>
          <View className="flex-row justify-between">
            <View
              className={`flex-1 p-4 rounded-lg mr-2 ${
                isDark
                  ? "bg-gray-800 border border-gray-700"
                  : "bg-white border border-gray-200"
              } shadow-sm`}
            >
              <Text className="text-2xl font-bold text-center text-green-500">
                12
              </Text>
              <Text
                className={`text-sm text-center ${
                  isDark ? "text-gray-300" : "text-gray-600"
                }`}
              >
                Days Active
              </Text>
            </View>
            <View
              className={`flex-1 p-4 rounded-lg mx-1 ${
                isDark
                  ? "bg-gray-800 border border-gray-700"
                  : "bg-white border border-gray-200"
              } shadow-sm`}
            >
              <Text className="text-2xl font-bold text-center text-blue-500">
                3
              </Text>
              <Text
                className={`text-sm text-center ${
                  isDark ? "text-gray-300" : "text-gray-600"
                }`}
              >
                Profile Updates
              </Text>
            </View>
            <View
              className={`flex-1 p-4 rounded-lg ml-2 ${
                isDark
                  ? "bg-gray-800 border border-gray-700"
                  : "bg-white border border-gray-200"
              } shadow-sm`}
            >
              <Text className="text-2xl font-bold text-center text-purple-500">
                5
              </Text>
              <Text
                className={`text-sm text-center ${
                  isDark ? "text-gray-300" : "text-gray-600"
                }`}
              >
                Achievements
              </Text>
            </View>
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}
