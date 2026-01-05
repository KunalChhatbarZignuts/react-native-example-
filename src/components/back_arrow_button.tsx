import BackArrow from "@/assets/icons/Iconly/Bold/Arrow - Left.svg";
import { Colors } from "@/src/theme/app_color";
import { router } from "expo-router";
import { Pressable, ViewStyle } from "react-native";

type BackArrowButtonProps = {
  onPress?: () => void;
  style?: ViewStyle;
  size?: number;
  color?: string;
};

export default function BackArrowButton({
  onPress,
  style,
  size = 24,
  color = Colors.grey[900],
}: BackArrowButtonProps) {
  const handlePress = () => {
    console.log("Back Press");
    if (onPress) {
      onPress();
    } else {
      router.back(); // default behavior
    }
  };

  return (
    <Pressable hitSlop={12} onPress={handlePress} style={style}>
      <BackArrow width={size} height={size} color={color} />
    </Pressable>
  );
}
