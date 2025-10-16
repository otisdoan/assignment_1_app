# Multi-Screen Profile App with Theme Support and State Management

A comprehensive React Native profile application built with Expo Router, featuring Netflix-inspired UI design, theme switching, and form validation.

## 🚀 Features

### Core Functionality

- **Multi-Screen Navigation**: Seamless navigation between Home, Profile, Edit Profile, and Settings screens
- **Theme Support**: Light/Dark mode switching with persistent state across the app
- **State Management**: Context API for both theme and profile data management
- **Form Validation**: Comprehensive form validation using Formik and Yup
- **Responsive Design**: Netflix-inspired UI with NativeWind styling

### Screens

1. **HomeScreen**: Welcome interface with profile preview and navigation options
2. **ProfileScreen**: Full profile display with user information and stats
3. **EditProfileScreen**: Form-based profile editing with validation
4. **SettingsScreen**: Theme toggle and app preferences

## 🛠️ Technology Stack

- **React Native** with Expo
- **Expo Router** for navigation
- **NativeWind** for styling (Tailwind CSS for React Native)
- **Formik & Yup** for form handling and validation
- **Context API** for state management
- **TypeScript** for type safety

## 📁 Project Structure

```
app/
├── (tabs)/
│   ├── index.tsx          # Home Screen
│   ├── profile.tsx        # Profile Screen
│   ├── settings.tsx       # Settings Screen
│   └── _layout.tsx        # Tab Navigation Layout
├── edit-profile.tsx       # Edit Profile Modal
├── modal.tsx             # General Modal
└── _layout.tsx           # Root Layout with Providers

components/
├── profile-card.tsx       # Reusable Profile Card Component
├── theme-toggle.tsx      # Theme Switch Component
└── ui/                   # UI Components

context/
├── ThemeContext.tsx      # Theme State Management
└── ProfileContext.tsx    # Profile Data Management
```

## 🎨 Design Features

### Netflix-Inspired UI

- **Color Scheme**: Netflix red (#ef4444) as primary color
- **Typography**: Bold, modern fonts with proper hierarchy
- **Layout**: Card-based design with shadows and rounded corners
- **Dark Mode**: Deep blacks and grays for dark theme
- **Light Mode**: Clean whites and light grays for light theme

### Responsive Components

- **ProfileCard**: Displays user avatar, name, bio, and edit button
- **ThemeToggle**: Switch component for theme switching
- **Form Fields**: Validated input fields with error states

## 🔧 State Management

### ThemeContext

- Manages light/dark/system theme modes
- Provides theme state across all components
- Handles theme switching functionality

### ProfileContext

- Stores user profile data (name, bio, email, avatar)
- Provides profile update functionality
- Manages profile reset functionality

## 📝 Form Validation

### EditProfileScreen

- **Name**: Required, 2-50 characters
- **Email**: Required, valid email format
- **Bio**: Required, 10-200 characters
- Real-time validation with error messages
- Character count display for bio field

## 🚀 Getting Started

1. **Install Dependencies**:

   ```bash
   npm install
   ```

2. **Start Development Server**:

   ```bash
   npm start
   ```

3. **Run on Device/Simulator**:
   - Press `i` for iOS simulator
   - Press `a` for Android emulator
   - Scan QR code with Expo Go app

## 📱 Usage

### Navigation Flow

1. **Home Screen** → View profile preview and navigate to other screens
2. **Profile Screen** → View full profile information and stats
3. **Edit Profile** → Modify profile information with validation
4. **Settings** → Toggle theme and manage app preferences

### Theme Switching

- Toggle between light and dark modes
- Theme preference persists across app sessions
- System theme detection available

### Profile Management

- View current profile information
- Edit profile with form validation
- Reset profile to default values
- Real-time form validation feedback

## 🎯 Key Features Demonstrated

### Component Architecture

- Reusable components with proper TypeScript interfaces
- Context-based state management
- Custom hooks for theme and profile data

### Navigation

- Tab-based navigation for main screens
- Modal presentation for editing screens
- Proper navigation flow and back button handling

### Styling

- NativeWind integration with Tailwind CSS
- Dark/light theme support
- Responsive design principles
- Netflix-inspired visual design

### Form Handling

- Formik integration for form state management
- Yup validation schemas
- Real-time validation feedback
- Proper keyboard handling and accessibility

## 🔍 Code Quality

- **TypeScript**: Full type safety throughout the application
- **ESLint**: Code linting and formatting
- **Component Separation**: Clear separation of concerns
- **Error Handling**: Proper error states and user feedback
- **Accessibility**: Proper accessibility labels and keyboard navigation

## 📋 Requirements Fulfilled

✅ **Multi-Screen Navigation**: Stack Navigator with tabs and modals  
✅ **Theme Support**: Light/Dark mode with Context API  
✅ **State Management**: Profile data with Context API  
✅ **Form Validation**: Formik and Yup integration  
✅ **Netflix UI**: Inspired design with proper styling  
✅ **Reusable Components**: ProfileCard and ThemeToggle  
✅ **Responsive Layout**: Flexbox-based responsive design  
✅ **NativeWind**: Tailwind CSS styling throughout

This application demonstrates modern React Native development practices with a focus on user experience, code organization, and maintainable architecture.
