import { StyleSheet, Text, View } from "react-native";

import AuthButton from "@/components/AuthButton";
import { router } from "expo-router";
import React from "react";
import AuthStepper from "../../components/AuthStepper";
import { COLORS } from "../../constants/colors";

export default function OTP() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Create Account</Text>

      <AuthStepper step={2} />

      <View style={styles.otpContainer}>
        <View style={styles.otpBox} />
        <View style={styles.otpBox} />
        <View style={styles.otpBox} />
        <View style={styles.otpBox} />
      </View>

      <Text style={styles.resend}>
        Resend Code
      </Text>

      <View style={styles.buttonContainer}>
        <AuthButton
          title="Next →"
          onPress={() =>
            router.push("/auth/preferences")
          }
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
    alignItems: "center",
    paddingTop: 80,
  },

  title: {
    fontFamily: "PlayfairDisplay-Regular",
    fontSize: 27,
    marginBottom: 25,
  },

  otpContainer: {
    flexDirection: "row",
    gap: 10,
    marginTop: 30,
  },

  otpBox: {
    width: 40,
    height: 40,
    borderWidth: 1,
    borderColor: COLORS.border,
    backgroundColor: "#FFF",
  },

  resend: {
    marginTop: 20,
    color: "#4E6EF2",
    fontSize: 14,
  },

  buttonContainer: {
    marginTop: 60,
  },
});