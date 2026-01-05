import { Stack } from "expo-router";
import React from "react";
import { GestureHandlerRootView } from "react-native-gesture-handler";
import { SafeAreaProvider, SafeAreaView } from "react-native-safe-area-context";

export default function RootLayout() {
    return (
        <SafeAreaProvider>
            <GestureHandlerRootView style={{ flex: 1 }}>
                <SafeAreaView style={{ flex: 1 }} edges={["top", "bottom"]}>
                    <Stack
                        screenOptions={{
                            headerShown: false,
                        }}
                    />
                </SafeAreaView>
            </GestureHandlerRootView>
        </SafeAreaProvider>
    );
}
