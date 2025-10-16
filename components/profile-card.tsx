import { useProfile } from "@/context/ProfileContext";
import { useTheme } from "@/context/ThemeContext";
import React from "react";
import { Image, Text, TouchableOpacity, View } from "react-native";

interface ProfileCardProps {
  onEditPress?: () => void;
  showEditButton?: boolean;
}

export const ProfileCard: React.FC<ProfileCardProps> = ({
  onEditPress,
  showEditButton = true,
}) => {
  const { isDark } = useTheme();
  const { profile } = useProfile();

  return (
    <View
      className={`p-6 rounded-2xl mx-4 my-4 ${
        isDark
          ? "bg-gray-800 border border-gray-700"
          : "bg-white border border-gray-200"
      } shadow-lg`}
    >
      {/* Avatar Section */}
      <View className="items-center mb-6">
        <View
          className={`w-24 h-24 rounded-full ${
            isDark ? "bg-red-600" : "bg-red-500"
          } items-center justify-center mb-4`}
        >
          {profile.avatar ? (
            <Image
              source={{ uri: profile.avatar }}
              className="w-full h-full rounded-full"
            />
          ) : (
            <Text className="text-white text-2xl font-bold">
              {profile.name.charAt(0).toUpperCase()}
            </Text>
          )}
        </View>
      </View>

      {/* Profile Info */}
      <View className="items-center mb-6">
        <Text
          className={`text-2xl font-bold mb-2 ${
            isDark ? "text-white" : "text-gray-900"
          }`}
        >
          {profile.name}
        </Text>
        <Text
          className={`text-base text-center leading-6 ${
            isDark ? "text-gray-300" : "text-gray-600"
          }`}
        >
          {profile.bio}
        </Text>
        {profile.email && (
          <Text
            className={`text-sm mt-2 ${
              isDark ? "text-gray-400" : "text-gray-500"
            }`}
          >
            {profile.email}
          </Text>
        )}
      </View>

      {/* Edit Button */}
      {showEditButton && onEditPress && (
        <TouchableOpacity
          onPress={onEditPress}
          className={`py-3 px-6 rounded-lg ${
            isDark
              ? "bg-red-600 active:bg-red-700"
              : "bg-red-500 active:bg-red-600"
          }`}
        >
          <Text className="text-white font-semibold text-center">
            Edit Profile
          </Text>
        </TouchableOpacity>
      )}
    </View>
  );
};
