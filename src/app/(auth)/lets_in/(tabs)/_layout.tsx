// app/(tabs)/_layout.tsx
import {
  default as ProductIcon,
  default as ProductIconUnSelected,
} from "@/assets/icons/Iconly/Bold/Category.svg";
import {
  default as AddToCart,
  default as AddToCartUnSelected,
} from "@/assets/icons/Iconly/Bold/Download.svg";
import {
  default as AddToFav,
  default as AddToFavUnSelected,
} from "@/assets/icons/Iconly/Bold/Heart.svg";
import { CartProvider } from "@/src/context/cart_context";
import { Colors } from "@/src/theme/app_color";
import { Tabs } from "expo-router";
import React from "react";
import { View } from "react-native";
export default function TabLayout() {
  return (
    <CartProvider>
      <View style={{ backgroundColor: Colors.red, flex: 1 }}>
        <Tabs
          screenOptions={{
            headerShown: false,
            tabBarStyle: {
              height: 68,
              paddingBottom: 16,
              marginBottom: 0,
            },
            tabBarLabelStyle: { fontSize: 14 },
            tabBarActiveTintColor: Colors.primary,
            tabBarInactiveTintColor: "#999", // inactive color
            tabBarIconStyle: {
              marginTop: 4,
              marginBottom: 8,
            },
          }}
        >
          <Tabs.Screen
            name="product_list/product_list"
            options={{
              title: "Products",
              tabBarIcon: ({ focused, color }) =>
                !focused ? (
                  <ProductIconUnSelected width={24} height={24} color={color} />
                ) : (
                  <ProductIcon width={24} height={24} color={color} />
                ),
            }}
          />
          <Tabs.Screen
            name="add_to_favorites/add_to_favorites"
            options={{
              title: "Favorites",
              tabBarIcon: ({ focused, color }) =>
                !focused ? (
                  <AddToFavUnSelected width={24} height={24} color={color} />
                ) : (
                  <AddToFav width={24} height={24} color={color} />
                ),
            }}
          />
          <Tabs.Screen
            name="add_to_cart/add_to_cart"
            options={{
              title: "Cart",
              tabBarIcon: ({ focused, color }) =>
                !focused ? (
                  <AddToCartUnSelected width={24} height={24} color={color} />
                ) : (
                  <AddToCart width={24} height={24} color={color} />
                ),
            }}
          />
        </Tabs>
      </View>
    </CartProvider>
  );
}
