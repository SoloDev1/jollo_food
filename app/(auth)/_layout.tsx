import {View, Text} from 'react-native'
import React from 'react'
import {SafeAreaView} from "react-native-safe-area-context";
import {Slot} from "expo-router";


const Auth_Layout = () => {
    return (
        <SafeAreaView>
            <Text>Auth</Text>
            <Slot />
        </SafeAreaView>
    )
}
export default Auth_Layout
