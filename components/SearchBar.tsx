import { images } from "@/constants";
import { router, useLocalSearchParams } from "expo-router";
import { useState } from "react";
import { useDebouncedCallback } from "use-debounce";

import { Image, TextInput, TouchableOpacity, View } from "react-native";

const SearchBar = () => {
  const params = useLocalSearchParams<{ query?: string }>();
  console.log(params);
  const [query, setQuery] = useState(params.query);

  const debouncedSearch = useDebouncedCallback(
    (text: string) => router.push(`/search?query=${text}`),
    500,
  );

  const handleSearch = (text: string) => {
    setQuery(text);
    debouncedSearch(text);
  };
  return (
    <View className="searchbar shadow-md shadow-black/10">
      <TextInput
        className="flex-1 p-5"
        placeholder="Search your favorite food"
        value={query}
        onChangeText={handleSearch}
        placeholderTextColor={"gray"}
        returnKeyType="search"
      />

      <TouchableOpacity
        className="pr-5 "
        onPress={() => console.log("Search Pressed")}
      >
        <Image source={images.search} className="size-6" resizeMode="contain" />
      </TouchableOpacity>
    </View>
  );
};

export default SearchBar;
