import {View, Text, Button} from 'react-native'
import React from 'react'
import {router} from "expo-router";

const Profile = () => {
    return (
        <View>
            <Text>Profile</Text>
            <Button  title={'Sign Up'} onPress={() => {router.push('/cart')}} />
        </View>
    )
}
export default Profile
