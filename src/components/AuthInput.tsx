import React from "react";
import { StyleSheet, TextInput } from "react-native";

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
  return (
    <TextInput
        placeholder={placeholder}
        value={value}
        onChangeText={onChangeText}
        style={styles.input}
        secureTextEntry={secureTextEntry}
        />
  );
}

const styles = StyleSheet.create({
  input: {
    width: 260,
    height: 42,
    borderWidth: 1,
    borderColor: "#D9D9D9",
    backgroundColor: "#FFFFFF",
    marginBottom: 16,
    paddingHorizontal: 12,
    fontFamily: "PlayfairDisplay-Regular",
    },
});