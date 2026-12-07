import { MaterialCommunityIcons } from "@expo/vector-icons";
import React, { useState } from "react";
import { StyleSheet, TextInput, TouchableOpacity, View } from "react-native";

export default function AuthInput({
  placeholder,
  value,
  onChangeText,
  secureTextEntry = false,
}: {
  placeholder: string;
  value?: string;
  onChangeText?: (text: string) => void;
  secureTextEntry?: boolean;
}) {

  const [hidden, setHidden] =
    useState(secureTextEntry);

  return (
    <View style={styles.inputContainer}>
      <TextInput
        placeholder={placeholder}
        value={value}
        onChangeText={onChangeText}
        secureTextEntry={hidden}
        style={styles.input}
      />

      {secureTextEntry && (
        <TouchableOpacity
          onPress={() => setHidden(!hidden)}
        >
          <MaterialCommunityIcons
            name={
              hidden
                ? "eye-off-outline"
                : "eye-outline"
            }
            size={22}
            color="#808080"
          />
        </TouchableOpacity>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
inputContainer: {
  width: 260,
  height: 42,

  borderWidth: 1,
  borderColor: "#D9D9D9",

  backgroundColor: "#FFFFFF",

  borderRadius: 4,

  flexDirection: "row",
  alignItems: "center",

  paddingHorizontal: 12,

  marginBottom: 16,
},

input: {
  flex: 1,
  fontFamily: "PlayfairDisplay-Regular",
},
});