# Gen-1 Pokédex App

A modern, highly visual, and interactive Pokédex mobile application built in React Native using **Expo SDK 54** and **React Navigation**. The app consumes live data from the public [PokeAPI](https://pokeapi.co/) to display details, stats, and official high-resolution artwork for the original 151 Gen-1 Pokémon.

## 📱 Features

- **National Gen-1 Pokédex:** Lists the original 151 Pokémon with high-resolution official artwork.
- **Search & Filter:** Instantly filter Pokémon by name or National Pokédex number.
- **Dynamic Details Page:** Features type-specific header background coloring, height/weight metrics (with imperial conversions), and combat stats represented by animated progress bars.
- **Session Favorites:** Toggle Pokémon favorites with instant UI response and persistence during list scrolls.
- **Multi-Screen Navigation:** 
  - **Root Drawer Navigator:** Links to Home, Settings, and Help screens with a custom branding header and a mock Logout confirmation dialog.
  - **Bottom Tab Navigator:** Easy toggling between the Pokédex stack and the About info screen.
  - **Stack Navigator:** Handles smooth transitions from the Pokémon grid list to individual details cards.
- **Dynamic Theme Mode:** System-integrated Light and Dark theme toggles inside the Settings screen for instant app-wide styling redraws.

## 🛠️ Technology Stack

- **Framework:** React Native (Expo SDK 54)
- **Navigation:** `@react-navigation` (Native Stack, Bottom Tabs, Drawer)
- **Icons:** `@expo/vector-icons` (Ionicons)
- **Data Source:** [PokeAPI](https://pokeapi.co/)
- **Theme State:** React Context API

## 🚀 Getting Started

### Prerequisites

Make sure you have Node.js and the Expo CLI installed.

### Installation

1. Clone the repository and navigate to the project directory:
   ```bash
   cd assignment4
   ```
2. Install the required dependencies:
   ```bash
   npm install
   ```

### Running the App

Start the Expo development server:
   ```bash
   npm run start
   ```

Using the Metro terminal menu:
- Press **w** to open and run in a web browser.
- Press **a** to run in an Android emulator (or device with Expo Go).
- Press **i** to run in an iOS simulator (or device with Expo Go).

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.
