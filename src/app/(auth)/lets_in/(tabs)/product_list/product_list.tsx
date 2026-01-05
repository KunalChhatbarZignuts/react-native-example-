import { Product } from "@/src/api/product_module/models/product_model";
import { getProductListApi } from "@/src/api/product_module/products.api";
import ProductDetailesBottomSheet from "@/src/components/bottom_sheets/product_detailes_bottom_sheet";
import ProductCard from "@/src/components/product_card";
import { useCart } from "@/src/context/cart_context";
import { Colors } from "@/src/theme/app_color";
import BottomSheet, { BottomSheetBackdrop } from "@gorhom/bottom-sheet";
import { Stack } from "expo-router";
import React, {
    useCallback,
    useEffect,
    useMemo,
    useRef,
    useState,
} from "react";
import {
    ActivityIndicator,
    Dimensions,
    FlatList,
    StyleSheet,
    TouchableOpacity,
    View,
} from "react-native";
import { GestureHandlerRootView } from "react-native-gesture-handler";

const { width } = Dimensions.get("window");
const CARD_WIDTH = (width - 48) / 2;

export default function ProductsList() {
    const [products, setProducts] = useState<Product[]>([]);
    const [loading, setLoading] = useState(true);
    const { addToCart, isItemInCart } = useCart();
    const [selectedProduct, setSelectedProduct] = useState<Product | null>(
        null
    );
    const renderBackdrop = useCallback(
        (props: any) => (
            <BottomSheetBackdrop
                {...props}
                disappearsOnIndex={-1} // Backdrop hides when sheet is closed
                appearsOnIndex={0} // Backdrop shows when sheet opens
                opacity={0.5} // Adjust dimness level
                pressBehavior="close" // Optional: tap backdrop to close sheet
            />
        ),
        []
    );
    const bottomSheetRef = useRef<BottomSheet>(null);
    const snapPoints = useMemo(() => ["70%", "80%"], []);

    useEffect(() => {
        getProductListApi()
            .then((res) => {
                setProducts(res ?? []);
            })
            .catch((err) => console.error(err))
            .finally(() => setLoading(false));
    }, []);

    // Fixed function to handle selection and opening
    const onPressProduct = (item: Product) => {
        setSelectedProduct(item);
        // Small delay ensures state is set before the sheet tries to animate
        setTimeout(() => {
            bottomSheetRef.current?.snapToIndex(0);
        }, 50);
    };

    if (loading) {
        return (
            <View style={styles.loader}>
                <ActivityIndicator color={Colors.primary} size="large" />
            </View>
        );
    }

    return (
        <>
            <Stack.Screen
                options={{
                    headerShown: false,
                }}
            />
            <GestureHandlerRootView style={{ flex: 1 }}>
                <View style={styles.container}>
                    <FlatList
                        style={{ backgroundColor: Colors.white }}
                        data={products}
                        numColumns={2}
                        showsVerticalScrollIndicator={false}
                        keyExtractor={(item) => item.id.toString()}
                        contentContainerStyle={styles.list}
                        columnWrapperStyle={styles.row}
                        renderItem={({ item }) => {
                            const alreadyAdded = isItemInCart(item.id);

                            return (
                                <View style={styles.cardWrapper}>
                                    <TouchableOpacity
                                        activeOpacity={0.7}
                                        onPress={() => onPressProduct(item)}
                                    >
                                        <ProductCard
                                            item={item}
                                            isShowFavButton={true}
                                            onTapFavButton={() =>
                                                console.log("Fav tapped")
                                            }
                                            onTapAddToCart={() =>
                                                addToCart(item)
                                            }
                                            isShowAddToCartButton={
                                                !alreadyAdded
                                            }
                                        />
                                    </TouchableOpacity>
                                </View>
                            );
                        }}
                    />

                    <BottomSheet
                        ref={bottomSheetRef}
                        index={-1}
                        snapPoints={snapPoints}
                        enablePanDownToClose={true}
                        enableDynamicSizing={false}
                        backdropComponent={renderBackdrop}
                        // REMOVE THESE:
                        // detached={true}
                        // style={{ marginHorizontal: 16 }}

                        // ADD THIS to ensure it sticks to the very bottom
                        bottomInset={0}
                        // Optional: Customize handle or background styles here
                        backgroundStyle={{
                            backgroundColor: Colors.white,
                            borderTopLeftRadius: 20, // Only top corners
                            borderTopRightRadius: 20,
                        }}
                    >
                        {/* Remove padding from this wrapper so it doesn't block touches needlessly */}
                        <View style={{ flex: 1 }}>
                            {selectedProduct ? (
                                <ProductDetailesBottomSheet
                                    product={selectedProduct}
                                    onAddToCart={() => {
                                        addToCart(selectedProduct);
                                        bottomSheetRef.current?.close();
                                    }}
                                />
                            ) : (
                                <ActivityIndicator
                                    size="small"
                                    color={Colors.primary}
                                />
                            )}
                        </View>
                    </BottomSheet>
                </View>
            </GestureHandlerRootView>
        </>
    );
}

const styles = StyleSheet.create({
    container: {
        backgroundColor: Colors.white,
    },
    loader: {
        backgroundColor: Colors.white,
        alignItems: "center",
        justifyContent: "center",
    },
    list: {},
    row: {
        justifyContent: "space-between",
    },
    cardWrapper: {
        width: CARD_WIDTH,
        marginBottom: 16,
    },
    contentContainer: {},
});
