import { StyleSheet, Text, View } from "react-native";

import AuthButton from "@/components/AuthButton";
import { router } from "expo-router";
import React from "react";
import AuthInput from "../../components/AuthInput";
import AuthStepper from "../../components/AuthStepper";

export default function Password() {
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
        onPress={() => router.push("/auth/otp")}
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