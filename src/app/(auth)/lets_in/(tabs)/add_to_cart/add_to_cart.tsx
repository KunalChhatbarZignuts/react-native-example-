import ProductCard from "@/src/components/product_card";
import { useCart } from "@/src/context/cart_context";
import { Colors } from "@/src/theme/app_color";
import React from "react";
import { FlatList, Text, View } from "react-native";
export default function AddToCart() {
  const { cartItems, removeFromCart } = useCart();

  if (cartItems.length === 0) {
    return (
      <View
        style={{
          flex: 1,
          justifyContent: "center",
          alignItems: "center",
          backgroundColor: Colors.white,
        }}
      >
        <Text>Your cart is empty 🛒</Text>
      </View>
    );
  }

  return (
    <FlatList
      style={{ backgroundColor: Colors.white }}
      data={cartItems}
      keyExtractor={(item) => item.id.toString()}
      renderItem={({ item }) => {
        return (
          <View style={{ marginHorizontal: 16, marginVertical: 8 }}>
            <ProductCard
              item={item}
              isShowFavButton={false}
              onTapAddToCart={() => removeFromCart(item.id)}
              onTapFavButton={function (): void {}}
              isShowAddToCartButton={false}
            />
          </View>
        );
      }}
    />
  );
}
