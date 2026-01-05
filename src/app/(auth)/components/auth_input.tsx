import { Colors } from "@/src/theme/app_color";
import { withOpacity } from "@/src/utils/data_utiles";
import { useState } from "react";
import {
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";

import EyeCloseIcon from "@/assets/icons/Iconly/Bold/Hide.svg";
import EyeOpenIcon from "@/assets/icons/Iconly/Bold/Show.svg";

interface AuthInputProps {
  Icon: React.FC<any>;
  placeholder: string;
  value: string;
  onChangeText: (text: string) => void;
  keyboardType?: "default" | "email-address" | "visible-password";
  secureTextEntry?: boolean;
  error?: string;
}

export default function AuthInput({
  Icon,
  placeholder,
  value,
  onChangeText,
  keyboardType = "default",
  secureTextEntry = false,
  error,
}: AuthInputProps) {
  const [isFocused, setIsFocused] = useState(false);
  const [isPasswordVisible, setIsPasswordVisible] = useState(false);

  const showPassword = secureTextEntry && !isPasswordVisible;
  const hasError = !!error;

  return (
    <View>
      <View
        style={[
          styles.inputWrapper,
          isFocused && styles.inputWrapperFocused,
          hasError && styles.inputWrapperError,
        ]}
      >
        {/* Left Icon */}
        <Icon
          width={20}
          height={20}
          color={
            hasError
              ? Colors.error
              : isFocused
              ? Colors.primary
              : Colors.grey[500]
          }
        />

        {/* Input */}
        <TextInput
          value={value}
          onChangeText={onChangeText}
          placeholder={placeholder}
          placeholderTextColor={Colors.grey[400]}
          keyboardType={keyboardType}
          secureTextEntry={showPassword}
          autoCapitalize="none"
          style={styles.input}
          selectionColor={Colors.primary}
          onFocus={() => setIsFocused(true)}
          onBlur={() => setIsFocused(false)}
        />

        {/* 👁️ Eye toggle */}
        {secureTextEntry && (
          <TouchableOpacity
            onPress={() => setIsPasswordVisible((prev) => !prev)}
            hitSlop={8}
          >
            {isPasswordVisible ? (
              <EyeOpenIcon width={20} height={20} />
            ) : (
              <EyeCloseIcon width={20} height={20} />
            )}
          </TouchableOpacity>
        )}
      </View>

      {/* ❗ Error Text */}
      {hasError && <Text style={styles.errorText}>{error}</Text>}
    </View>
  );
}
const styles = StyleSheet.create({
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
  inputWrapperError: {
    borderColor: Colors.error,
  },
  input: {
    flex: 1,
    marginLeft: 12,
    marginRight: 8,
    fontSize: 16,
    color: Colors.grey[900],
  },
  errorText: {
    marginTop: 6,
    fontSize: 12,
    color: Colors.error,
    marginLeft: 4,
  },
});
