import CartButton from "@/components/CartButton";
import { images, offers } from "@/constants";
import cn from "clsx";
import { router, useLocalSearchParams } from "expo-router";
import React, { Fragment, useState } from "react";
import {
  FlatList,
  Image,
  Pressable,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function Index() {
  const params = useLocalSearchParams<{ path?: string }>();
  const [route, setRoute] = useState(params.path);

  const handleRoute = (text: string) => {
    router.push({
      pathname: "/(tabs)/search", // 👈 Change this to your actual Search Page route
      params: { query: text }, // 👈 This passes the text to the search bar
    });
  };

  return (
    <SafeAreaView className="flex-1 bg-white">
      <FlatList
        data={offers}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item, index }) => {
          const isEven = index % 2 === 0;

          return (
            <View>
              <Pressable
                className={cn(
                  "offer-card justify-between",
                  isEven ? "flex-row-reverse" : "flex-row",
                )}
                style={{ backgroundColor: item.color }}
                android_ripple={{ color: "#fffff22" }}
                onPress={() => {
                  handleRoute(item.title);
                }}
              >
                {({ pressed }) => (
                  <Fragment>
                    <View className={"h-full w-1/2"}>
                      <Image
                        source={item.image}
                        className={"size-full"}
                        resizeMode={"contain"}
                      />
                    </View>
                    <View
                      className={cn(
                        "offer-card__info",
                        isEven ? "pl-10" : "pr-10",
                      )}
                    >
                      <Text className={"text-white h1-bold leading-tight"}>
                        {item.title}
                      </Text>
                      <Image
                        source={images.arrowRight}
                        className={"size-10"}
                        resizeMode={"contain"}
                        tintColor={"#ffffff"}
                      />
                    </View>
                  </Fragment>
                )}
              </Pressable>
            </View>
          );
        }}
        contentContainerClassName="px-5 pb-28"
        ListHeaderComponent={() => (
          <View className="flex-between flex-row w-full my-5 px-5">
            <View className="flex-start">
              <Text className="small-bold text-primary">DELIVERY TO</Text>
              <TouchableOpacity
                className={"flex-center flex-row gap-x-1 mt-0.5"}
                onPress={() => {}}
              >
                <Text className={"paragraph-bold text-dark-100"}>Nigeria</Text>
                <Image
                  source={images.arrowDown}
                  className="size-3"
                  resizeMode={"contain"}
                />
              </TouchableOpacity>
            </View>
            <CartButton />
          </View>
        )}
      />
    </SafeAreaView>
  );
}
