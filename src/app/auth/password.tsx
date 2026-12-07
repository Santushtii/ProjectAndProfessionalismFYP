import AuthButton from "@/components/AuthButton";
import { useRegisterStore } from "@/store/registerStore";
import { router } from "expo-router";
import React, { useState } from "react";
import { Alert, StyleSheet, Text, View } from "react-native";
import AuthInput from "../../components/AuthInput";
import AuthStepper from "../../components/AuthStepper";


export default function Password() {
      const [confirmPassword, setConfirmPassword] =
        useState("");

    const {
        password,
        setPassword,
    } = useRegisterStore();
  return (
    <View style={styles.container}>

      <Text style={styles.title}>Create Account</Text>

      <AuthStepper step={2} />

      <AuthInput
        placeholder="Password"
        secureTextEntry
      />

      <AuthInput
        placeholder="Confirm Password"
        secureTextEntry
      />

      <AuthButton
        title="Next →"
        onPress={() => {

            if (!password) {
            Alert.alert(
                "Missing Password",
                "Please enter a password."
            );
            return;
            }

            if (password.length < 8) {
            Alert.alert(
                "Weak Password",
                "Password must contain at least 8 characters."
            );
            return;
            }

            if (password !== confirmPassword) {
            Alert.alert(
                "Password Mismatch",
                "Passwords do not match."
            );
            return;
            }

            router.push("/auth/otp");

        }}
        />

    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    paddingTop: 80,
    backgroundColor: "#F5F5F5",
  },

  title: {
    fontSize: 27,
    fontFamily: "PlayfairDisplay-Regular",
    marginBottom: 25,
  },
});