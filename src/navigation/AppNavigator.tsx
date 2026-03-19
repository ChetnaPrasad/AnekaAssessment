import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import HomeScreenSection from '../screens/HomeScreen/HomeScreenSection';
import HomeScreenSection3 from '../screens/HomeScreen/HomeScreenSection3';
import HomeScreenSection4 from '../screens/HomeScreen/HomeScreenSection4';
import HomeScreen from '../screens/HomeScreen/HomeScreen';
import ResetPasswordScreen from '../screens/ResetPasswordScreen/ResetPasswordScreen';
import VerificationScreen from '../screens/ValidationScreen/VerificationScreen';
import SignInScreen from '../screens/SignInScreen/SignInScreen';
import SignUpScreen from '../screens/SignUpScreen/SignUpScreen';
import SplashScreen from '../screens/Splash/SplashScreen';

const Stack = createNativeStackNavigator();

const AppNavigator = () => {
  return (
    <NavigationContainer>
      <Stack.Navigator screenOptions={{ headerShown: false }}>
        <Stack.Screen name="Splash" component={SplashScreen} />
        <Stack.Screen name="SignUp" component={SignUpScreen} />
        <Stack.Screen name="SignIn" component={SignInScreen} />
        <Stack.Screen name="Verification" component={VerificationScreen} />
        <Stack.Screen name="ResetPassword" component={ResetPasswordScreen} />
        <Stack.Screen name="Home" component={HomeScreen} />
        <Stack.Screen name="HomeScreenSection" component={HomeScreenSection} />
        <Stack.Screen
          name="HomeScreenSection3"
          component={HomeScreenSection3}
        />
        <Stack.Screen
          name="HomeScreenSection4"
          component={HomeScreenSection4}
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
};

export default AppNavigator;
