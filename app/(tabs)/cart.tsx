import {View, Text, Button} from 'react-native'
import React from 'react'
import {router} from "expo-router";


const Cart = () => {
    return (
        <View>
            <Text>Cart</Text>
            <Button  title={'Home'} onPress={() => {router.push('/')}} />
        </View>
    )
}
export default Cart
