import React from 'react';
import { StyleSheet, View, Text, Image, Alert } from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { 
  createDrawerNavigator, 
  DrawerContentScrollView, 
  DrawerItemList, 
  DrawerItem 
} from '@react-navigation/drawer';
import { Ionicons } from '@expo/vector-icons';

// Import Screens
import HomeScreen from './src/screens/HomeScreen';
import DetailsScreen from './src/screens/DetailsScreen';
import AboutScreen from './src/screens/AboutScreen';
import SettingsScreen from './src/screens/SettingsScreen';
import HelpScreen from './src/screens/HelpScreen';

// Initialize Navigators
const Stack = createNativeStackNavigator();
const Tab = createBottomTabNavigator();
const Drawer = createDrawerNavigator();

// 1. Stack Navigator for Pokedex List & Detail views
function HomeStackNavigator() {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen name="Pokedex" component={HomeScreen} />
      <Stack.Screen name="Details" component={DetailsScreen} />
    </Stack.Navigator>
  );
}

// 2. Bottom Tab Navigator containing Home and About tabs
function BottomTabNavigator() {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        tabBarIcon: ({ focused, color, size }) => {
          let iconName;

          if (route.name === 'HomeTab') {
            iconName = focused ? 'home' : 'home-outline';
          } else if (route.name === 'About') {
            iconName = focused ? 'information-circle' : 'information-circle-outline';
          }

          return <Ionicons name={iconName} size={size} color={color} />;
        },
        tabBarActiveTintColor: '#E3350D',
        tabBarInactiveTintColor: '#8A8A8F',
        tabBarStyle: {
          borderTopWidth: 1,
          borderTopColor: '#E5E5EA',
          backgroundColor: '#ffffff',
          paddingBottom: 4,
          height: 60,
        },
        tabBarLabelStyle: {
          fontSize: 12,
          fontWeight: '500',
        },
        headerShown: false,
      })}
    >
      <Tab.Screen 
        name="HomeTab" 
        component={HomeStackNavigator} 
        options={{ tabBarLabel: 'Home' }}
      />
      <Tab.Screen 
        name="About" 
        component={AboutScreen} 
        options={{ tabBarLabel: 'About' }}
      />
    </Tab.Navigator>
  );
}

// Custom Drawer Content to render header banner and Logout option
function CustomDrawerContent(props) {
  return (
    <DrawerContentScrollView {...props} contentContainerStyle={styles.drawerContainer}>
      {/* Brand Header */}
      <View style={styles.drawerHeader}>
        <Image 
          source={{ uri: 'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/items/poke-ball.png' }}
          style={styles.drawerLogo}
        />
        <Text style={styles.drawerTitle}>Pokédex App</Text>
        <Text style={styles.drawerSubtitle}>Gen-1 Edition</Text>
      </View>
      
      {/* Default navigation list */}
      <View style={styles.drawerItemsContainer}>
        <DrawerItemList {...props} />
      </View>

      {/* Logout Action */}
      <View style={styles.drawerFooter}>
        <DrawerItem
          label="Logout"
          labelStyle={styles.logoutLabel}
          icon={({ color, size }) => (
            <Ionicons name="log-out-outline" size={size} color="#E3350D" />
          )}
          onPress={() => {
            Alert.alert(
              "Logout",
              "Are you sure you want to log out of the Pokédex?",
              [
                { text: "Cancel", style: "cancel" },
                { 
                  text: "Logout", 
                  onPress: () => {
                    Alert.alert("Logged Out", "You have successfully logged out.");
                  },
                  style: "destructive"
                }
              ]
            );
          }}
        />
      </View>
    </DrawerContentScrollView>
  );
}

// 3. Root Drawer Navigator wrapping bottom tabs and secondary settings screens
export default function App() {
  return (
    <NavigationContainer>
      <Drawer.Navigator
        drawerContent={(props) => <CustomDrawerContent {...props} />}
        screenOptions={{
          drawerActiveTintColor: '#E3350D',
          drawerInactiveTintColor: '#3A3A3C',
          drawerLabelStyle: {
            fontWeight: '600',
            fontSize: 15,
          },
          headerTintColor: '#3A3A3C',
          headerTitleStyle: {
            fontWeight: 'bold',
            fontSize: 18,
          },
          headerStyle: {
            backgroundColor: '#F5F6F8',
            elevation: 0,
            shadowOpacity: 0,
            borderBottomWidth: 0,
          }
        }}
      >
        <Drawer.Screen 
          name="Main" 
          component={BottomTabNavigator} 
          options={{ 
            title: 'Home',
            drawerIcon: ({ color, size }) => (
              <Ionicons name="home-outline" size={size} color={color} />
            )
          }}
        />
        <Drawer.Screen 
          name="Settings" 
          component={SettingsScreen} 
          options={{ 
            title: 'Settings',
            drawerIcon: ({ color, size }) => (
              <Ionicons name="settings-outline" size={size} color={color} />
            )
          }}
        />
        <Drawer.Screen 
          name="Help" 
          component={HelpScreen} 
          options={{ 
            title: 'Help and Support',
            drawerIcon: ({ color, size }) => (
              <Ionicons name="help-circle-outline" size={size} color={color} />
            )
          }}
        />
      </Drawer.Navigator>
    </NavigationContainer>
  );
}

const styles = StyleSheet.create({
  drawerContainer: {
    flex: 1,
  },
  drawerHeader: {
    paddingVertical: 32,
    paddingHorizontal: 20,
    backgroundColor: '#F5F6F8',
    alignItems: 'center',
    borderBottomWidth: 1,
    borderBottomColor: '#E5E5EA',
    marginBottom: 8,
  },
  drawerLogo: {
    width: 60,
    height: 60,
    marginBottom: 10,
  },
  drawerTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#3A3A3C',
  },
  drawerSubtitle: {
    fontSize: 12,
    color: '#8A8A8F',
    marginTop: 2,
  },
  drawerItemsContainer: {
    flex: 1,
  },
  drawerFooter: {
    borderTopWidth: 1,
    borderTopColor: '#E5E5EA',
    paddingVertical: 8,
  },
  logoutLabel: {
    color: '#E3350D',
    fontWeight: '600',
    fontSize: 15,
  },
});
