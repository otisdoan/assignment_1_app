import { ProfileCard } from "@/components/profile-card";
import { useTheme } from "@/context/ThemeContext";
import { useRouter } from "expo-router";
import React from "react";
import { SafeAreaView, ScrollView, Text, View } from "react-native";

export default function ProfileScreen() {
  const { isDark } = useTheme();
  const router = useRouter();

  const handleEditProfile = () => {
    router.push("/edit-profile");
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
          Profile
        </Text>
      </View>

      <ScrollView className="flex-1">
        {/* Profile Card */}
        <ProfileCard onEditPress={handleEditProfile} />

        {/* Additional Profile Info */}
        <View
          className={`mx-4 p-6 rounded-2xl mb-4 ${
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
            About Me
          </Text>
          <Text
            className={`text-base leading-6 ${
              isDark ? "text-gray-300" : "text-gray-600"
            }`}
          >
            I'm passionate about creating amazing user experiences with React
            Native. This profile app demonstrates modern mobile development
            practices including state management, theming, and navigation.
          </Text>
        </View>

        {/* Stats Section */}
        <View
          className={`mx-4 p-6 rounded-2xl mb-4 ${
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
            Profile Stats
          </Text>
          <View className="flex-row justify-between">
            <View className="items-center">
              <Text
                className={`text-2xl font-bold ${
                  isDark ? "text-green-500" : "text-green-600"
                }`}
              >
                12
              </Text>
              <Text
                className={`text-sm ${
                  isDark ? "text-gray-400" : "text-gray-500"
                }`}
              >
                Days Active
              </Text>
            </View>
            <View className="items-center">
              <Text
                className={`text-2xl font-bold ${
                  isDark ? "text-blue-500" : "text-blue-600"
                }`}
              >
                3
              </Text>
              <Text
                className={`text-sm ${
                  isDark ? "text-gray-400" : "text-gray-500"
                }`}
              >
                Profile Updates
              </Text>
            </View>
            <View className="items-center">
              <Text
                className={`text-2xl font-bold ${
                  isDark ? "text-purple-500" : "text-purple-600"
                }`}
              >
                5
              </Text>
              <Text
                className={`text-sm ${
                  isDark ? "text-gray-400" : "text-gray-500"
                }`}
              >
                Achievements
              </Text>
            </View>
          </View>
        </View>

        {/* Recent Activity Timeline */}
        <View
          className={`mx-4 p-6 rounded-2xl mb-4 ${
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
            Recent Activity
          </Text>
          <View className="space-y-3">
            {[
              {
                action: "Updated profile information",
                time: "2 hours ago",
                icon: "✏️",
              },
              {
                action: "Changed theme preferences",
                time: "1 day ago",
                icon: "🌙",
              },
              {
                action: "Modified bio section",
                time: "2 days ago",
                icon: "📝",
              },
            ].map((activity, index) => (
              <View key={index} className="flex-row items-center">
                <Text className="text-lg mr-3">{activity.icon}</Text>
                <View className="flex-1">
                  <Text
                    className={`text-sm font-medium ${
                      isDark ? "text-white" : "text-gray-900"
                    }`}
                  >
                    {activity.action}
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
          </View>
        </View>

        {/* Achievements Showcase */}
        <View
          className={`mx-4 p-6 rounded-2xl mb-4 ${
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
            Achievements
          </Text>
          <View className="flex-row flex-wrap gap-3">
            {[
              { title: "First Login", icon: "🎯", unlocked: true },
              { title: "Profile Complete", icon: "✅", unlocked: true },
              { title: "Theme Explorer", icon: "🎨", unlocked: true },
              { title: "Settings Master", icon: "⚡", unlocked: false },
            ].map((achievement, index) => (
              <View
                key={index}
                className={`w-20 h-20 rounded-lg items-center justify-center ${
                  achievement.unlocked
                    ? isDark
                      ? "bg-gradient-to-br from-yellow-600 to-orange-600"
                      : "bg-gradient-to-br from-yellow-400 to-orange-400"
                    : isDark
                      ? "bg-gray-700 border border-gray-600"
                      : "bg-gray-100 border border-gray-300"
                }`}
              >
                <Text
                  className={`text-xl ${
                    achievement.unlocked ? "" : "opacity-50"
                  }`}
                >
                  {achievement.icon}
                </Text>
                {achievement.unlocked && (
                  <Text className="text-xs text-white font-bold">✨</Text>
                )}
              </View>
            ))}
          </View>
        </View>

        {/* Settings Link */}
        <View className="px-6 mb-8">
          <View
            className={`py-4 px-6 rounded-lg border ${
              isDark
                ? "border-gray-600 bg-gray-800"
                : "border-gray-300 bg-white"
            }`}
          >
            <Text
              className={`text-center font-semibold ${
                isDark ? "text-white" : "text-gray-900"
              }`}
            >
              ⚙️ Settings & Preferences
            </Text>
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}
