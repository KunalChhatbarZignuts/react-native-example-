// app/components/bottom_sheets/product_detailes_bottom_sheet.tsx
import { Product } from "@/src/api/product_module/models/product_model";
import { Colors } from "@/src/theme/app_color";
import { BottomSheetScrollView } from "@gorhom/bottom-sheet";
import React from "react";
import { Image, StyleSheet, Text, TouchableOpacity, View } from "react-native";

interface Props {
    product: Product;
    onAddToCart: () => void;
}

const ProductDetailesBottomSheet = ({ product, onAddToCart }: Props) => {
    return (
        <BottomSheetScrollView
            // flex: 1 is crucial here!
            style={{ flex: 1 }}
            contentContainerStyle={styles.scrollContent}
            showsVerticalScrollIndicator={false}
        >
            {/* NO extra Views here unless they have flex: 1 */}
            {product.image && (
                <Image source={{ uri: product.image }} style={styles.image} />
            )}

            <View style={styles.infoContainer}>
                <Text style={styles.title}>{product.title}</Text>
                <Text style={styles.price}>${product.price.toFixed(2)}</Text>
                <Text style={styles.description}>{product.description}</Text>
            </View>

            <TouchableOpacity style={styles.button} onPress={onAddToCart}>
                <Text style={styles.buttonText}>Add to Cart</Text>
            </TouchableOpacity>
        </BottomSheetScrollView>
    );
};

export default ProductDetailesBottomSheet;

const styles = StyleSheet.create({
    scrollContent: {
        padding: 16, // Better to put padding here for the whole scrollable area
        paddingBottom: 60, // Extra space at the bottom
    },
    container: {
        backgroundColor: Colors.white,
    },
    image: {
        width: "100%",
        height: 200,
        marginBottom: 20,
        resizeMode: "contain",
        backgroundColor: Colors.background.primary,
    },
    infoContainer: {
        marginBottom: 24,
    },
    title: {
        fontSize: 22,
        fontWeight: "bold",
        marginBottom: 8,
        color: "#000",
    },
    price: {
        fontSize: 20,
        fontWeight: "700",
        color: Colors.primary,
        marginBottom: 12,
    },
    description: {
        fontSize: 16,
        lineHeight: 24,
        color: Colors.grey[700],
    },
    button: {
        backgroundColor: Colors.primary,
        paddingVertical: 16,
        borderRadius: 12,
        alignItems: "center",
        // Shadow for iOS
        shadowColor: Colors.primary,
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.3,
        shadowRadius: 5,
        // Elevation for Android
        elevation: 4,
    },
    buttonText: {
        color: Colors.white,
        fontSize: 18,
        fontWeight: "700",
    },
});
