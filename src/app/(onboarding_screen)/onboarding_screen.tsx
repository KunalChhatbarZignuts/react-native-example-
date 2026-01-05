import { Colors } from "@/src/theme/app_color";
import { Typography } from "@/src/theme/typography";
import { LinearGradient } from "expo-linear-gradient";
import { Stack, router } from "expo-router";
import { useRef, useState } from "react";
import {
  Animated,
  Dimensions,
  FlatList,
  Image,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";

const { width } = Dimensions.get("window");

const DATA = [
  {
    id: "1",
    description: "Welcome to Bobo,a great friend to chat with you",
    image: require("../../../assets/images/ic_splash_screen.png"),
  },
  {
    id: "2",
    description: "If you are confused about what to do, just open Bobo",
    image: require("../../../assets/images/ic_splash_screen.png"),
  },
  {
    id: "3",
    description: "Bobo will be ready to chat and make you happy",
    image: require("../../../assets/images/ic_splash_screen.png"),
  },
];

export default function OnboardingScreen() {
  // Track horizontal scroll position
  const flatListRef = useRef<FlatList>(null);
  const [currentIndex, setCurrentIndex] = useState(0);

  const onNextPress = () => {
    if (currentIndex < DATA.length - 1) {
      flatListRef.current?.scrollToIndex({
        index: currentIndex + 1,
        animated: true,
      });
    } else {
      // TODO: Navigate to Home/Login
      console.log("Onboarding finished");
      router.replace("/lets_in/lets_in_screen");
    }
  };

  return (
    <>
      <Stack.Screen options={{ headerShown: false }} />

      <View style={styles.container}>
        <Animated.FlatList
          ref={flatListRef}
          data={DATA}
          horizontal
          pagingEnabled
          showsHorizontalScrollIndicator={false}
          keyExtractor={(item) => item.id}
          onMomentumScrollEnd={(e) => {
            const index = Math.round(e.nativeEvent.contentOffset.x / width);
            setCurrentIndex(index);
          }}
          renderItem={({ item }) => (
            <View style={styles.page}>
              <Image source={item.image} style={styles.image} />
              <Text style={[Typography.heading3, styles.description]}>
                {item.description}
              </Text>
            </View>
          )}
        />
        {/* Page Indicator (Dots) */}
        <View style={styles.indicatorContainer}>
          {DATA.map((_, index) => (
            <View
              key={index}
              style={[
                styles.dot,
                // Active dot style
                currentIndex === index && styles.activeDot,
              ]}
            />
          ))}
        </View>
        <TouchableOpacity activeOpacity={0.9} onPress={onNextPress}>
          <View style={styles.buttonShadow}>
            <LinearGradient
              colors={["#00E5C0", "#00C2A8"]}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 1 }}
              style={styles.gradientButton}
            >
              <Text style={styles.buttonText}>
                {currentIndex === DATA.length - 1 ? "Get Started" : "Next"}
              </Text>
            </LinearGradient>
          </View>
        </TouchableOpacity>
      </View>
    </>
  );
}
const styles = StyleSheet.create({
  container: {
    backgroundColor: Colors.white,
    padding: 0,
    flex: 1,
  },

  // Page content
  page: {
    width,
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: 20,
  },

  image: {
    width: "100%",
    height: "50%", // FIXED height (not %)
    resizeMode: "contain",
    marginBottom: 16,
  },

  description: {
    paddingTop: 60,
    textAlign: "center",
    paddingHorizontal: 10,
  },

  // Indicator container
  indicatorContainer: {
    flexDirection: "row",
    justifyContent: "center",
    marginVertical: 12, // SMALL & CONTROLLED
  },

  dot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: "#ccc",
    marginHorizontal: 4,
  },

  activeDot: {
    backgroundColor: Colors.primary,
    width: 32,
  },
  buttonShadow: {
    alignSelf: "center",

    marginBottom: 58,
    marginTop: 40,
    shadowColor: "#00C2A8",
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.35,
    shadowRadius: 20,
    elevation: 8, // Android glow
  },

  gradientButton: {
    height: 56,
    paddingHorizontal: 28, // controls width
    paddingVertical: 14,
    borderRadius: 28, // FULL pill shape
    alignItems: "center",
    justifyContent: "center",
  },

  buttonText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "600",
  },
  button: {
    backgroundColor: Colors.primary,
    marginBottom: 58,
    marginTop: 40,
    paddingVertical: 14,
    borderRadius: 10,
    alignItems: "center",
  },
});
