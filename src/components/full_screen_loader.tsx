import { Colors } from "@/src/theme/app_color";
import React from "react";
import {
    ActivityIndicator,
    Modal,
    ModalProps,
    StyleSheet,
    View,
} from "react-native";

interface FullScreenLoaderProps extends ModalProps {
    visible: boolean;
}

export default function FullScreenLoader({ visible }: FullScreenLoaderProps) {
    if (!visible) return null;

    return (
        <Modal
            transparent
            animationType="fade"
            statusBarTranslucent
            onRequestClose={() => {}}
        >
            <View style={styles.overlay}>
                <ActivityIndicator size="small" color={Colors.primary} />
            </View>
        </Modal>
    );
}

const styles = StyleSheet.create({
    overlay: {
        flex: 1,
        backgroundColor: "rgba(0,0,0,0.3)",
        justifyContent: "center",
        alignItems: "center",
    },
});
