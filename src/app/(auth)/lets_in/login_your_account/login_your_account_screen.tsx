import PasswordIcon from "@/assets/icons/Iconly/Bold/Lock.svg";
import EmailIcon from "@/assets/icons/Iconly/Bold/Message.svg";
import { loginApi } from "@/src/api";
import BackArrowButton from "@/src/components/back_arrow_button";
import FullScreenLoader from "@/src/components/full_screen_loader";
import PrimaryButton from "@/src/components/primary_button";
import { Colors } from "@/src/theme/app_color";
import { Typography } from "@/src/theme/typography";
import { sleep, withOpacity } from "@/src/utils/data_utiles";
import { router } from "expo-router";
import { useState } from "react";
import {
    Keyboard,
    ScrollView,
    StyleSheet,
    Text,
    TouchableWithoutFeedback,
    View,
} from "react-native";
import AuthInput from "../../components/auth_input";
import RememberMe from "../../components/remember_me";

export default function LoginYourAccountScreen() {
    const [loading, setLoading] = useState(false);
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [rememberMe, setRememberMe] = useState(false);
    const [errors, setErrors] = useState<{ email?: string; password?: string }>(
        {}
    );
    const validateForm = () => {
        const newErrors: typeof errors = {};

        if (!email.trim()) {
            newErrors.email = "Email is required";
        } else if (!/\S+@\S+\.\S+/.test(email)) {
            newErrors.email = "Enter a valid email";
        }

        if (!password.trim()) {
            newErrors.password = "Password is required";
        } else if (password.length < 6) {
            newErrors.password = "Minimum 6 characters required";
        }

        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    const handleSubmit = async () => {
        if (!validateForm()) return;
        try {
            setLoading(true);
            await await loginApi({
                username: email,
                password: password,
            });
            // ⏳ Minimum loader display time (e.g. 1.2 seconds)
            await sleep(2000);
        } catch (error) {
            console.log("Login_your_account_screen : ", error);
        } finally {
            setLoading(false);
            console.log("Login_Successful");
            console.log("Login Data:", {
                email,
                password,
                rememberMe,
            });
            router.replace("/(auth)/lets_in/(tabs)/product_list/product_list");
        }
    };
    return (
        <>
            <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
                <ScrollView
                    contentContainerStyle={styles.container}
                    keyboardShouldPersistTaps="handled"
                    showsVerticalScrollIndicator={false}
                >
                    <BackArrowButton />

                    <Text style={[Typography.heading1, styles.title]}>
                        Login to your Account
                    </Text>

                    <View style={{ marginTop: 32 }}>
                        <AuthInput
                            Icon={EmailIcon}
                            placeholder="Enter your email"
                            keyboardType="email-address"
                            value={email}
                            onChangeText={setEmail}
                            error={errors.email}
                        />
                    </View>

                    <View style={{ marginTop: 24 }}>
                        <AuthInput
                            Icon={PasswordIcon}
                            placeholder="Enter your password"
                            secureTextEntry
                            value={password}
                            onChangeText={setPassword}
                            error={errors.password}
                        />
                    </View>

                    <View style={styles.rememberMeWrapper}>
                        <RememberMe
                            checked={rememberMe}
                            onToggle={() => setRememberMe((prev) => !prev)}
                        />
                    </View>

                    <PrimaryButton
                        title="Login"
                        onPress={handleSubmit}
                        disabled={!email || !password}
                        gradient={false}
                    />

                    <View style={[styles.divider, { marginTop: 34 }]}>
                        <View style={styles.line} />
                        <Text
                            style={[Typography.bodyXLarge.semibold, styles.or]}
                        >
                            or continue with
                        </Text>
                        <View style={styles.line} />
                    </View>
                </ScrollView>
            </TouchableWithoutFeedback>
            {/* 🔒 BLOCKING LOADER */}
            <FullScreenLoader visible={loading} />
        </>
    );
}
const styles = StyleSheet.create({
    container: {
        flexGrow: 1,
        paddingTop: 16,
        backgroundColor: Colors.white,
    },
    title: {
        fontWeight: "bold",
        color: Colors.grey[900],
        marginTop: 32,
    },
    inputWrapper: {
        flexDirection: "row",
        alignItems: "center",
        height: 56,
        borderRadius: 12,
        paddingHorizontal: 16,
        backgroundColor: Colors.grey[50],
        borderWidth: 1,
        borderColor: Colors.grey[200],
    },
    inputWrapperFocused: {
        backgroundColor: withOpacity(Colors.primary, 0.08),
        borderColor: Colors.primary,
    },
    input: {
        flex: 1,
        marginLeft: 12,
        fontSize: 16,
        color: Colors.grey[900],
    },
    rememberMeWrapper: {
        marginVertical: 32,
        alignItems: "center",
    },
    divider: {
        flexDirection: "row",
        alignItems: "center",
        marginVertical: 28,
    },
    line: {
        flex: 1,
        height: 1,
        backgroundColor: Colors.grey[200],
    },
    or: {
        paddingHorizontal: 20,
    },
});
