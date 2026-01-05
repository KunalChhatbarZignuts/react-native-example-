import { Colors } from "@/src/theme/app_color";
import { Typography } from "@/src/theme/typography";
import { LinearGradient } from "expo-linear-gradient";
import React from "react";
import {
    StyleSheet,
    Text,
    TextStyle,
    TouchableOpacity,
    View,
    ViewStyle,
} from "react-native";

type PrimaryButtonProps = {
    title: string;
    onPress: () => void;
    style?: ViewStyle;
    textStyle?: TextStyle;
    disabled?: boolean;
    gradient?: boolean; // new prop
};

const PrimaryButton = ({
    title,
    onPress,
    style,
    textStyle,
    disabled = false,
    gradient = true,
}: PrimaryButtonProps) => {
    const isDisabled = disabled;

    const buttonContent = (
        <Text
            style={[
                Typography.bodyLarge.bold,
                styles.buttonText,
                textStyle,
                isDisabled && styles.disabledText,
            ]}
        >
            {title}
        </Text>
    );

    return (
        <TouchableOpacity
            activeOpacity={0.8}
            onPress={onPress}
            disabled={isDisabled}
            style={[styles.container, style]}
        >
            <View style={[styles.buttonShadow, isDisabled && styles.noShadow]}>
                {isDisabled ? (
                    <View
                        style={[styles.gradientButton, styles.disabledButton]}
                    >
                        {buttonContent}
                    </View>
                ) : gradient ? (
                    <LinearGradient
                        colors={["#00E5C0", "#00C2A8"]}
                        start={{ x: 0, y: 0 }}
                        end={{ x: 1, y: 0.5 }}
                        style={styles.gradientButton}
                    >
                        {buttonContent}
                    </LinearGradient>
                ) : (
                    <View
                        style={[
                            styles.gradientButton,
                            { backgroundColor: Colors.primary },
                        ]}
                    >
                        {buttonContent}
                    </View>
                )}
            </View>
        </TouchableOpacity>
    );
};

export default PrimaryButton;

const styles = StyleSheet.create({
    container: {
        alignSelf: "stretch",
    },
    buttonShadow: {
        shadowColor: "#00C2A8",
        shadowOffset: { width: 0, height: 10 },
        shadowOpacity: 0.15,
        shadowRadius: 20,
        elevation: 4,
    },
    noShadow: {
        shadowColor: "transparent",
        shadowOpacity: 0,
        elevation: 0,
    },
    gradientButton: {
        height: 58,
        borderRadius: 30,
        alignItems: "center",
        justifyContent: "center",
    },
    disabledButton: {
        backgroundColor: Colors.grey[400],
    },
    buttonText: {
        color: Colors.white,
    },
    disabledText: {
        color: Colors.white,
    },
});
