import { useTheme } from "@/context/ThemeContext";
import React from "react";
import { Switch, Text, View } from "react-native";

interface ThemeToggleProps {
  showLabel?: boolean;
}

export const ThemeToggle: React.FC<ThemeToggleProps> = ({
  showLabel = true,
}) => {
  const { isDark, toggleTheme } = useTheme();

  return (
    <View className="flex-row items-center justify-between p-4">
      {showLabel && (
        <Text
          className={`text-lg font-semibold ${
            isDark ? "text-white" : "text-gray-900"
          }`}
        >
          Dark Mode
        </Text>
      )}
      <Switch
        value={isDark}
        onValueChange={toggleTheme}
        trackColor={{ false: "#767577", true: "#ef4444" }}
        thumbColor={isDark ? "#f4f3f4" : "#f4f3f4"}
      />
    </View>
  );
};
