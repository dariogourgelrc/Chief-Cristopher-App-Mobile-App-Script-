import React from 'react';
import { StatusBar } from 'expo-status-bar';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

// Import screens
import MainScreen from './screens/MainScreen';
import ChooseScreen from './screens/ChooseScreen';
import MenuScreen from './screens/MenuScreen';
import AddItemScreen from './screens/AddItemScreen';
import ProfileScreen from './screens/ProfileScreen';

// Define the type for our stack navigator
export type RootStackParamList = {
  Main: undefined;
  Choose: undefined;
  Menu: undefined;
  AddItem: undefined;
  Profile: undefined;
};

const Stack = createNativeStackNavigator<RootStackParamList>();

export default function App() {
  return (
    <NavigationContainer>
      <StatusBar style="auto" />
      <Stack.Navigator initialRouteName="Main">
        <Stack.Screen 
          name="Main" 
          component={MainScreen} 
          options={{ title: 'Chief Christopher App', headerShown: false }}
        />
        <Stack.Screen 
          name="Choose" 
          component={ChooseScreen} 
          options={{ title: 'Choose Options' }}
        />
        <Stack.Screen 
          name="Menu" 
          component={MenuScreen} 
          options={{ title: 'Menu Items' }}
        />
        <Stack.Screen 
          name="AddItem" 
          component={AddItemScreen} 
          options={{ title: 'Add New Item' }}
        />
        <Stack.Screen 
          name="Profile" 
          component={ProfileScreen} 
          options={{ title: 'Chef Profile' }}
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
