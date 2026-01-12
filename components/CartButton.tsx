import {Image, Text, TouchableOpacity, View} from 'react-native'
import React from 'react'
import {images} from "@/constants";
import {router} from "expo-router";



const CartButton = () => {
    const totalCart = 5;

    return (
        <TouchableOpacity className={'cart-btn'} onPress={() => {router.push('/cart')}}>
            <Image source={images.bag} className={'size-6'} resizeMode={'contain'} />
            {
                totalCart > 0 && (
                    <View className={'cart-badge'}>
                        <Text className={'small-bold text-white'}>{totalCart}</Text>
                    </View>
                )
            }

        </TouchableOpacity>
    )
}
export default CartButton;

