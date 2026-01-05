import { useFonts } from "expo-font";
import * as SplashScreen from "expo-splash-screen";
import { useEffect } from "react";
import Splash from "./splash_screen/splash_screen";

// Keep splash screen visible while fonts load
SplashScreen.preventAutoHideAsync();

export default function Index() {
    const [fontsLoaded] = useFonts({
        "Urbanist-Regular": require("../../assets/fonts/Urbanist-Regular.ttf"),
        "Urbanist-Medium": require("../../assets/fonts/Urbanist-Medium.ttf"),
        "Urbanist-SemiBold": require("../../assets/fonts/Urbanist-SemiBold.ttf"),
        "Urbanist-Bold": require("../../assets/fonts/Urbanist-Bold.ttf"),
    });

    useEffect(() => {
        if (fontsLoaded) {
            SplashScreen.hideAsync();
        }
    }, [fontsLoaded]);

    if (!fontsLoaded) {
        return null; // splash screen stays visible
    }

    return <Splash />;
}
