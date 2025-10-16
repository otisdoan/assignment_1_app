import { useProfile } from "@/context/ProfileContext";
import { useTheme } from "@/context/ThemeContext";
import { useRouter } from "expo-router";
import { Formik } from "formik";
import React from "react";
import {
  KeyboardAvoidingView,
  Platform,
  SafeAreaView,
  ScrollView,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import * as Yup from "yup";

const validationSchema = Yup.object().shape({
  name: Yup.string()
    .min(2, "Name must be at least 2 characters")
    .max(50, "Name must be less than 50 characters")
    .required("Name is required"),
  bio: Yup.string()
    .min(10, "Bio must be at least 10 characters")
    .max(200, "Bio must be less than 200 characters")
    .required("Bio is required"),
  email: Yup.string()
    .email("Please enter a valid email")
    .required("Email is required"),
});

export default function EditProfileScreen() {
  const { isDark } = useTheme();
  const { profile, updateProfile } = useProfile();
  const router = useRouter();

  const handleSave = (values: { name: string; bio: string; email: string }) => {
    updateProfile({
      name: values.name,
      bio: values.bio,
      email: values.email,
    });
    router.back();
  };

  const handleCancel = () => {
    router.back();
  };

  return (
    <SafeAreaView className={`flex-1 ${isDark ? "bg-black" : "bg-gray-50"}`}>
      {/* Header */}
      <View
        className={`px-6 py-4 border-b ${
          isDark ? "border-gray-800 bg-black" : "border-gray-200 bg-white"
        }`}
      >
        <View className="flex-row items-center justify-between">
          <TouchableOpacity onPress={handleCancel}>
            <Text
              className={`text-lg ${isDark ? "text-white" : "text-gray-900"}`}
            >
              Cancel
            </Text>
          </TouchableOpacity>
          <Text
            className={`text-lg font-semibold ${
              isDark ? "text-white" : "text-gray-900"
            }`}
          >
            Edit Profile
          </Text>
          <View style={{ width: 50 }} />
        </View>
      </View>

      <KeyboardAvoidingView
        behavior={Platform.OS === "ios" ? "padding" : "height"}
        className="flex-1"
      >
        <ScrollView className="flex-1">
          <Formik
            initialValues={{
              name: profile.name,
              bio: profile.bio,
              email: profile.email || "",
            }}
            validationSchema={validationSchema}
            onSubmit={handleSave}
          >
            {({
              handleChange,
              handleBlur,
              handleSubmit,
              values,
              errors,
              touched,
            }) => (
              <View className="px-6 py-6">
                {/* Form Fields */}
                <View
                  className={`p-6 rounded-2xl ${
                    isDark
                      ? "bg-gray-800 border border-gray-700"
                      : "bg-white border border-gray-200"
                  } shadow-lg`}
                >
                  {/* Name Field */}
                  <View className="mb-6">
                    <Text
                      className={`text-lg font-semibold mb-2 ${
                        isDark ? "text-white" : "text-gray-900"
                      }`}
                    >
                      Name
                    </Text>
                    <TextInput
                      value={values.name}
                      onChangeText={handleChange("name")}
                      onBlur={handleBlur("name")}
                      placeholder="Enter your name"
                      placeholderTextColor={isDark ? "#9ca3af" : "#6b7280"}
                      className={`py-3 px-4 rounded-lg border text-base ${
                        isDark
                          ? "bg-gray-700 border-gray-600 text-white"
                          : "bg-white border-gray-300 text-gray-900"
                      } ${errors.name && touched.name ? "border-red-500" : ""}`}
                    />
                    {errors.name && touched.name && (
                      <Text className="text-red-500 text-sm mt-1">
                        {errors.name}
                      </Text>
                    )}
                  </View>

                  {/* Email Field */}
                  <View className="mb-6">
                    <Text
                      className={`text-lg font-semibold mb-2 ${
                        isDark ? "text-white" : "text-gray-900"
                      }`}
                    >
                      Email
                    </Text>
                    <TextInput
                      value={values.email}
                      onChangeText={handleChange("email")}
                      onBlur={handleBlur("email")}
                      placeholder="Enter your email"
                      placeholderTextColor={isDark ? "#9ca3af" : "#6b7280"}
                      keyboardType="email-address"
                      autoCapitalize="none"
                      className={`py-3 px-4 rounded-lg border text-base ${
                        isDark
                          ? "bg-gray-700 border-gray-600 text-white"
                          : "bg-white border-gray-300 text-gray-900"
                      } ${
                        errors.email && touched.email ? "border-red-500" : ""
                      }`}
                    />
                    {errors.email && touched.email && (
                      <Text className="text-red-500 text-sm mt-1">
                        {errors.email}
                      </Text>
                    )}
                  </View>

                  {/* Bio Field */}
                  <View className="mb-6">
                    <Text
                      className={`text-lg font-semibold mb-2 ${
                        isDark ? "text-white" : "text-gray-900"
                      }`}
                    >
                      Bio
                    </Text>
                    <TextInput
                      value={values.bio}
                      onChangeText={handleChange("bio")}
                      onBlur={handleBlur("bio")}
                      placeholder="Tell us about yourself..."
                      placeholderTextColor={isDark ? "#9ca3af" : "#6b7280"}
                      multiline
                      numberOfLines={4}
                      textAlignVertical="top"
                      className={`py-3 px-4 rounded-lg border text-base ${
                        isDark
                          ? "bg-gray-700 border-gray-600 text-white"
                          : "bg-white border-gray-300 text-gray-900"
                      } ${errors.bio && touched.bio ? "border-red-500" : ""}`}
                    />
                    <Text
                      className={`text-sm mt-1 ${
                        isDark ? "text-gray-400" : "text-gray-500"
                      }`}
                    >
                      {values.bio.length}/200 characters
                    </Text>
                    {errors.bio && touched.bio && (
                      <Text className="text-red-500 text-sm mt-1">
                        {errors.bio}
                      </Text>
                    )}
                  </View>
                </View>

                {/* Action Buttons */}
                <View className="mt-6">
                  <TouchableOpacity
                    onPress={() => handleSubmit()}
                    className={`py-4 px-6 rounded-lg mb-3 ${
                      isDark
                        ? "bg-red-600 active:bg-red-700"
                        : "bg-red-500 active:bg-red-600"
                    }`}
                  >
                    <Text className="text-white font-semibold text-center text-lg">
                      Save Changes
                    </Text>
                  </TouchableOpacity>

                  <TouchableOpacity
                    onPress={handleCancel}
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
                      Cancel
                    </Text>
                  </TouchableOpacity>
                </View>
              </View>
            )}
          </Formik>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}
