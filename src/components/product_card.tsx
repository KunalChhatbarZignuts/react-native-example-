import AddToCartUnSelected from "@/assets/icons/Iconly/Bold/Download.svg";
import AddToFavUnSelected from "@/assets/icons/Iconly/Bold/Heart.svg";
import RemoveFromCart from "@/assets/icons/Iconly/Bold/Upload.svg";
import { Product } from "@/src/api/product_module/models/product_model";
import { Colors } from "@/src/theme/app_color";
import { Typography } from "@/src/theme/typography";
import React from "react";
import { Image, StyleSheet, Text, TouchableOpacity, View } from "react-native";

interface ProductCardProps {
  item: Product;
  isShowFavButton: boolean;
  isShowAddToCartButton: boolean;
  onTapFavButton: () => void;
  onTapAddToCart: () => void;
}

export default function ProductCard({
  item,
  isShowFavButton,
  isShowAddToCartButton,
  onTapFavButton,
  onTapAddToCart,
}: ProductCardProps) {
  return (
    <View style={styles.card}>
      {/* Image Wrapper */}
      <View style={styles.imageWrapper}>
        <Image source={{ uri: item.image }} style={styles.image} />

        {isShowFavButton && (
          <TouchableOpacity onPress={onTapFavButton} style={styles.favButton}>
            <View>
              <AddToFavUnSelected
                width={20}
                height={20}
                color={Colors.primary}
              />
            </View>
          </TouchableOpacity>
        )}
      </View>
      <Text numberOfLines={2} style={Typography.bodyMedium.medium}>
        {item.title}
      </Text>
      <View
        style={{
          flexDirection: "row",
          alignItems: "center",
          justifyContent: "space-between",
          marginTop: 8,
        }}
      >
        <Text style={[Typography.bodyMedium.bold, styles.price]}>
          ${item.price}
        </Text>
        {isShowAddToCartButton && (
          <TouchableOpacity onPress={onTapAddToCart}>
            <AddToCartUnSelected
              width={24}
              height={24}
              color={Colors.primary}
            />
          </TouchableOpacity>
        )}

        {!isShowAddToCartButton && (
          <TouchableOpacity onPress={onTapAddToCart}>
            <RemoveFromCart width={24} height={24} color={Colors.primary} />
          </TouchableOpacity>
        )}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: Colors.background.primary,
    borderRadius: 16,
    padding: 12,
    elevation: 2,
  },
  image: {
    width: "100%",
    height: 120,
    resizeMode: "contain",
    marginBottom: 8,
  },
  price: {
    color: Colors.primary,
    marginTop: 6,
  },
  imageWrapper: {
    position: "relative",
    marginBottom: 8,
  },
  favButton: {
    position: "absolute",
    right: 0,
    height: 36,
    width: 36,
    borderRadius: 18,
    backgroundColor: Colors.white,
    justifyContent: "center",
    alignItems: "center",
    elevation: 3,
  },
});
