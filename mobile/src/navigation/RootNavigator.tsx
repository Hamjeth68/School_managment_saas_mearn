import { createNativeStackNavigator } from "@react-navigation/native-stack"
import React from "react"
import { ActivityIndicator, View } from "react-native"
import { HomeScreen } from "../screens/HomeScreen"
import { LoginScreen } from "../screens/LoginScreen"
import { useAuth } from "../state/auth"

export type RootStackParamList = {
  Login: undefined
  Home: undefined
}

const Stack = createNativeStackNavigator<RootStackParamList>()

export function RootNavigator() {
  const { user, loading } = useAuth()

  if (loading) {
    return (
      <View style={{ flex: 1, alignItems: "center", justifyContent: "center" }}>
        <ActivityIndicator size="large" />
      </View>
    )
  }

  return (
    <Stack.Navigator>
      {user ? (
        <Stack.Screen name="Home" component={HomeScreen} options={{ title: "SchoolForte" }} />
      ) : (
        <Stack.Screen name="Login" component={LoginScreen} options={{ title: "Sign In" }} />
      )}
    </Stack.Navigator>
  )
}
