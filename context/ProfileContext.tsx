import React, { createContext, useContext, useState } from "react";

export interface UserProfile {
  id: string;
  name: string;
  bio: string;
  avatar?: string;
  email?: string;
}

interface ProfileContextType {
  profile: UserProfile;
  updateProfile: (updates: Partial<UserProfile>) => void;
  resetProfile: () => void;
}

const ProfileContext = createContext<ProfileContextType | undefined>(undefined);

export const useProfile = () => {
  const context = useContext(ProfileContext);
  if (!context) {
    throw new Error("useProfile must be used within a ProfileProvider");
  }
  return context;
};

interface ProfileProviderProps {
  children: React.ReactNode;
}

const defaultProfile: UserProfile = {
  id: "1",
  name: "John Doe",
  bio: "Welcome to my profile! I love creating amazing experiences with React Native.",
  avatar: undefined,
  email: "john.doe@example.com",
};

export const ProfileProvider: React.FC<ProfileProviderProps> = ({
  children,
}) => {
  const [profile, setProfile] = useState<UserProfile>(defaultProfile);

  const updateProfile = (updates: Partial<UserProfile>) => {
    setProfile((prev) => ({ ...prev, ...updates }));
  };

  const resetProfile = () => {
    setProfile(defaultProfile);
  };

  const value: ProfileContextType = {
    profile,
    updateProfile,
    resetProfile,
  };

  return (
    <ProfileContext.Provider value={value}>{children}</ProfileContext.Provider>
  );
};
