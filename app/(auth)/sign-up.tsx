import CustomButton from "@/components/CustomButton";
import CustomInput from "@/components/CustomInput";
import { createUser } from "@/lib/appwrite";
import { Ionicons } from "@expo/vector-icons";
import * as Sentry from "@sentry/react-native";
import { Link, router } from "expo-router";
import React, { useState } from "react";
import { Alert, Text, TouchableOpacity, View } from "react-native";

const SignUp = () => {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [form, setForm] = useState({ name: "", email: "", password: "" });
  const [showPassword, setShowPassword] = useState(false);

  const submit = async () => {
    const { name, email, password } = form;
    if (!name || !email || !password)
      return Alert.alert("Error", "Please enter the required field.");
    setIsSubmitting(true);
    try {
      await createUser({ email: email, password: password, name: name });
      router.replace("/");
    } catch (error) {
      const errorMessage = (error as Error).message;
      Alert.alert(
        "Error",
        errorMessage || "Something went wrong during sign up."
      );
      Sentry.captureException(error);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <View className="gap-10 bg-white rounded-lg mt-5 px-5">
      <CustomInput
        value={form.name}
        placeholder="Enter your Fullname"
        onChangeText={(text) => setForm((prev) => ({ ...prev, name: text }))}
        label="Name"
        secureTextEntry={false}
        keyboardType="default"
      />
      <CustomInput
        value={form.email}
        placeholder="Enter your Email"
        onChangeText={(text) => setForm((prev) => ({ ...prev, email: text }))}
        label="Email"
        secureTextEntry={false}
        keyboardType="email-address"
      />
      <View className="w-full flex-row items-center relative">
        <View className="flex-1">
          <CustomInput
            value={form.password}
            placeholder="Enter your Password"
            onChangeText={(text) =>
              setForm((prev) => ({ ...prev, password: text }))
            }
            label="Password"
            secureTextEntry={!showPassword}
          />
        </View>
        <TouchableOpacity
          onPress={() => setShowPassword(!showPassword)}
          className="absolute right-4 z-10"
        >
          <Ionicons
            name={showPassword ? "eye-off" : "eye"}
            size={24}
            color="gray"
          />
        </TouchableOpacity>
      </View>

      <CustomButton title="Sign Up" onPress={submit} isLoading={isSubmitting} />

      <View className="flex justify-center flex-row gap-2 ">
        <Text className="base-regular text-gray-100">
          Already have an account?
        </Text>

        <Link href={"./sign-in"} className="base-bold text-primary">
          Sign In
        </Link>
      </View>
    </View>
  );
};
export default SignUp;
