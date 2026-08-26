import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Feather } from '@expo/vector-icons';
import OnboardingScreen from '../screens/OnboardingScreen';
import DashboardScreen from '../screens/DashboardScreen';
import CourseCheckerScreen from '../screens/CourseCheckerScreen';
import CalculatorScreen from '../screens/CalculatorScreen';
import CareerScreen from '../screens/CareerScreen';
import OpportunitiesScreen from '../screens/OpportunitiesScreen';
import { colors } from '../theme/colors';
import { fonts } from '../theme/typography';

const RootStack = createNativeStackNavigator();
const Tab = createBottomTabNavigator();
const DashboardStack = createNativeStackNavigator();

function DashboardStackNavigator() {
  return (
    <DashboardStack.Navigator screenOptions={{ headerShown: false }}>
      <DashboardStack.Screen name="DashboardHome" component={DashboardScreen} />
      <DashboardStack.Screen
        name="CourseChecker"
        component={CourseCheckerScreen}
        options={{ headerShown: true, title: 'Course Checker' }}
      />
    </DashboardStack.Navigator>
  );
}

function MainTabs() {
  return (
    <Tab.Navigator
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: colors.growth,
        tabBarInactiveTintColor: '#9CA0AF',
        tabBarLabelStyle: { fontFamily: fonts.bodyMedium, fontSize: 10 },
        tabBarStyle: { borderTopColor: colors.border },
      }}
    >
      <Tab.Screen
        name="DashboardTab"
        component={DashboardStackNavigator}
        options={{ title: 'Dashboard', tabBarIcon: ({ color, size }) => <Feather name="grid" color={color} size={size} /> }}
      />
      <Tab.Screen
        name="CalculatorTab"
        component={CalculatorScreen}
        options={{ title: 'Calculator', tabBarIcon: ({ color, size }) => <Feather name="hash" color={color} size={size} /> }}
      />
      <Tab.Screen
        name="CareerTab"
        component={CareerScreen}
        options={{ title: 'Career', tabBarIcon: ({ color, size }) => <Feather name="briefcase" color={color} size={size} /> }}
      />
      <Tab.Screen
        name="OpportunitiesTab"
        component={OpportunitiesScreen}
        options={{ title: 'Opportunities', tabBarIcon: ({ color, size }) => <Feather name="award" color={color} size={size} /> }}
      />
    </Tab.Navigator>
  );
}

export default function RootNavigator() {
  return (
    <RootStack.Navigator screenOptions={{ headerShown: false }}>
      <RootStack.Screen name="Onboarding" component={OnboardingScreen} />
      <RootStack.Screen name="Main" component={MainTabs} />
    </RootStack.Navigator>
  );
}
