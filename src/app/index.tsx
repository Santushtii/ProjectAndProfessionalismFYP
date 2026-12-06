import { router } from "expo-router";
import React from "react";
import { StyleSheet, Text, View } from "react-native";
import AuthButton from "../components/AuthButton";
import { COLORS } from "../constants/colors";

export default function Home() {
  return (
    <View style={styles.container}>
      <View style={styles.circle} />

      <Text style={styles.logo}>MOSAIC </Text>
      <Text style={styles.inf}> Maternal Offline Support and Assistance Integration Coordination </Text>

      <AuthButton
        title="Create Account"
        onPress={() => {
          console.log("Pressed");
          router.push("/auth/personal");
        }}
      />

      <View style={{ height: 20 }} />

      <AuthButton
        title="Log In"
        onPress={() => router.push("/auth/login")}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
    justifyContent: "center",
    alignItems: "center",
  },

  circle: {
    width: 230,
    height: 230,
    borderRadius: 115,
    backgroundColor: COLORS.logo,
    marginBottom: 35,
  },

  logo: {
    fontSize: 32,
    marginBottom: 7,
    letterSpacing: 2,
  },

  inf: {
    fontSize: 16,
    marginBottom: 50,
    textAlign: "center",
    width: 250,
  },
});