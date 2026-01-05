import { Colors } from "@/src/theme/app_color";
import { router, Stack } from "expo-router";
import { useEffect, useRef, useState } from "react";
import { Animated, StyleSheet } from "react-native";

export default function SplashScreen() {
    const fadeAnim = useRef(new Animated.Value(1)).current;

    const [bgColor, setBgColor] = useState(Colors.white);
    const [logo, setLogo] = useState(
        require("../../../assets/images/ic_splash_screen.png")
    );

    useEffect(() => {
        const timer = setTimeout(() => {
            Animated.timing(fadeAnim, {
                toValue: 0,
                duration: 1000,
                useNativeDriver: true,
            }).start(() => {
                setBgColor(Colors.primary);
                setLogo(
                    require("../../../assets/images/ic_splash_screen_alt.png")
                );

                Animated.timing(fadeAnim, {
                    toValue: 1,
                    duration: 1000,
                    useNativeDriver: true,
                }).start(() => {
                    // Need to check hear user Login or not if login then go directly to the tabs screen
                    if (false) {
                    } else {
                        // ⏩ Navigate to onboarding after animation
                        router.replace(
                            "/(onboarding_screen)/onboarding_screen"
                        );
                    }
                });
            });
        }, 1000);

        return () => clearTimeout(timer);
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, []);

    return (
        <>
            <Stack.Screen options={{ headerShown: false }} />

            <Animated.View
                style={[styles.container, { backgroundColor: bgColor }]}
            >
                <Animated.Image
                    source={logo}
                    style={[styles.logo, { opacity: fadeAnim }]}
                    resizeMode="contain"
                />
            </Animated.View>
        </>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
    },
    logo: {
        width: "100%",
        height: "40%",
    },
});
