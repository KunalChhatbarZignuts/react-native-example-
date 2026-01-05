import AppleIcon from "@/assets/icons/AppIcons/ic_apple.svg";
import FaceBookIcon from "@/assets/icons/AppIcons/ic_facebook.svg";
import GoogleIcon from "@/assets/icons/AppIcons/ic_google.svg";
import PrimaryButton from "@/src/components/primary_button";
import { Colors } from "@/src/theme/app_color";
import { Typography } from "@/src/theme/typography";
import { router } from "expo-router";
import { Image, StyleSheet, Text, TouchableOpacity, View } from "react-native";

type SocialButtonProps = {
    Icon: React.FC<any>;
    title: string;
};

const SocialButton = ({ Icon, title }: SocialButtonProps) => (
    <TouchableOpacity>
        <View style={styles.socialButton}>
            <Icon width={24} height={24} style={styles.svg} />
            <Text style={Typography.bodyLarge.semibold}>{title}</Text>
        </View>
    </TouchableOpacity>
);

export default function LetsInScreen() {
    return (
        <View style={styles.container}>
            <Image
                source={require("../../../../assets/images/ic_app_icon.png")}
                style={styles.image}
            />

            <Text style={[Typography.heading1, styles.title]}>
                Let’s you in
            </Text>

            <SocialButton Icon={FaceBookIcon} title="Continue with Facebook" />
            <SocialButton Icon={GoogleIcon} title="Continue with Google" />
            <SocialButton Icon={AppleIcon} title="Continue with Apple" />
            <View style={styles.divider}>
                <View style={styles.line} />
                <Text style={[Typography.bodyXLarge.semibold, styles.or]}>
                    or
                </Text>
                <View style={styles.line} />
            </View>
            <PrimaryButton
                title="Sign in with password"
                onPress={() => {
                    console.log("Sign in pressed");
                    router.navigate(
                        "/lets_in/login_your_account/login_your_account_screen"
                    );
                }}
                style={{ marginTop: 12 }} // You can pass custom margins here
                gradient={false}
            />
            <View
                style={{
                    flexDirection: "row",
                    justifyContent: "center",
                    marginTop: 32,
                }}
            >
                <Text
                    style={[
                        Typography.bodyMedium.regular,
                        {
                            color: Colors.grey[500],
                        },
                    ]}
                >
                    Don’t have an account?
                </Text>
                <Text
                    style={[
                        Typography.bodyMedium.semibold,
                        {
                            color: Colors.primary,
                            marginLeft: 4,
                        },
                    ]}
                >
                    Sign up
                </Text>
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
    },
    image: {
        height: 203,
        width: 250,
        resizeMode: "contain",
        alignSelf: "center",
        marginBottom: 10,
    },
    title: {
        alignSelf: "center",
        marginBottom: 16,
    },
    socialButton: {
        height: 60,
        borderRadius: 8,
        borderWidth: 1,
        borderColor: Colors.grey[200],
        alignItems: "center",
        justifyContent: "center",
        flexDirection: "row",
        marginTop: 16,
    },
    svg: {
        marginRight: 12,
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
