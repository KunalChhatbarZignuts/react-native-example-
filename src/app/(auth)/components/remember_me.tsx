import { Colors } from "@/src/theme/app_color";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";

interface RememberMeProps {
    checked: boolean;
    onToggle: () => void;
}

export default function RememberMe({ checked, onToggle }: RememberMeProps) {
    return (
        <TouchableOpacity
            style={styles.container}
            onPress={onToggle}
            activeOpacity={0.8}
        >
            <View style={[styles.checkbox, checked && styles.checkboxChecked]}>
                {checked && <Text style={styles.tick}>✓</Text>}
            </View>

            <Text style={styles.text}>Remember me</Text>
        </TouchableOpacity>
    );
}

const styles = StyleSheet.create({
    container: {
        flexDirection: "row",
        alignItems: "center",
    },
    checkbox: {
        width: 20,
        height: 20,
        borderRadius: 6,
        borderWidth: 2,
        borderColor: Colors.grey[400],
        alignItems: "center",
        justifyContent: "center",
    },
    checkboxChecked: {
        borderColor: Colors.primary,
    },
    tick: {
        fontSize: 14,
        color: Colors.primary,
        fontWeight: "bold",
        lineHeight: 18,
    },
    text: {
        marginLeft: 10,
        fontSize: 14,
        color: Colors.grey[900],
    },
});
