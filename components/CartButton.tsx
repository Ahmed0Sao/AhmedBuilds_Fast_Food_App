import {View, Text, TouchableOpacity, Image} from 'react-native'
import React from 'react'
import {images} from "@/constants";

const CartButton = () => {
    const total_items =10;
    return (
        <TouchableOpacity className={"cart-btn"} onPress={() =>{}}>
            <Image source={images.bag} className={"size-5"} resizeMode={"contain"}/>

            {total_items > 0 && (
                <View className={"cart-badge"}>
                    <Text className={"small-bold text-white"}>{total_items}</Text>
                </View>
            )}
        </TouchableOpacity>
    )
}
export default CartButton
