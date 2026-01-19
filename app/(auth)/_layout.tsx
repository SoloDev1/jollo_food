import { images } from "@/constants";
// import useAuthStore from "@/store/auth.store";
// import { Redirect, Slot } from "expo-router";
import { Slot } from "expo-router";
import React from "react";

import {
  Dimensions,
  Image,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  StatusBar,
  View,
} from "react-native";

const AuthLayout = () => {
  // const { isAuthenticated } = useAuthStore();
  // if (isAuthenticated) {
  //   return <Redirect href={"/"} />;
  // }

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === "ios" ? "padding" : "height"}
      className="flex-1"
    >
      <StatusBar className={"text-white"} />
      <ScrollView
        className="bg-white h-full"
        keyboardShouldPersistTaps="handled"
      >
        <View
          className="w-full relative mb-10"
          style={{ height: Dimensions.get("screen").height / 2.25 }}
        >
          <Image
            source={images.loginGraphic}
            className="size-full rounded-b-lg"
            resizeMode="cover"
          />
          <Image
            source={images.logo}
            className="self-center size-44 absolute -bottom-16 z-10 "
          />
        </View>
        <Slot />
      </ScrollView>
    </KeyboardAvoidingView>
  );
};
export default AuthLayout;
