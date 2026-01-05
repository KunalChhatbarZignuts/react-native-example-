import { Colors } from "@/src/theme/app_color";
import { Stack } from "expo-router";

export default function AuthLayout() {
    return (
        <Stack
            screenOptions={{
                headerShown: false,
                contentStyle: {
                    flex: 1,
                    backgroundColor: Colors.white,
                    paddingHorizontal: 16,
                },
            }}
        />
    );
}
