import React, {
  useEffect,
  useState,
} from "react";

import {
  ActivityIndicator,
  Image,
  StyleSheet,
  Text,
  View,
} from "react-native";

import { router } from "expo-router";

import AuthButton from "../components/AuthButton";

import { getSession } from "../services/session";

export default function Index() {

  const [checkingSession,
    setCheckingSession] =
    useState(true);

  useEffect(() => {

    const checkSession =
      async () => {

      const session =
        await getSession();

      if (session) {

        router.replace(
          "/dashboard/general"
        );

        return;
      }

      setCheckingSession(false);
    };

    checkSession();

  }, []);

  if (checkingSession) {

    return (
      <View
        style={styles.loadingContainer}
      >

        <ActivityIndicator
          size="large"
          color="#6BA9A7"
        />

      </View>
    );
  }

  return (
    <View style={styles.container}>

      <Image
        source={require("../../assets/images/mosaic-logo.png")}
        style={styles.logo}
        resizeMode="contain"
      />

      <Text style={styles.title}>
        MOSAIC
      </Text>

      <Text style={styles.subtitle}>
        Maternal Offline Support and
        {"\n"}
        Assistance Coordination
      </Text>

      <View
        style={styles.buttonContainer}
      >

        <AuthButton
          title="Create Account"
          onPress={() =>
            router.push(
              "/auth/personal"
            )
          }
        />

        <View
          style={{ height: 15 }}
        />

        <AuthButton
          title="Log In"
          outlined
          onPress={() =>
            router.push(
              "/auth/login"
            )
          }
        />

      </View>

    </View>
  );
}

const styles = StyleSheet.create({

  container: {
    flex: 1,
    backgroundColor: "#FFFFFF",

    alignItems: "center",
    justifyContent: "center",

    paddingHorizontal: 30,
  },

  loadingContainer: {
    flex: 1,

    justifyContent: "center",
    alignItems: "center",

    backgroundColor: "#FFFFFF",
  },

  logo: {
    width: 140,
    height: 140,

    marginBottom: 20,
  },

  title: {
    fontSize: 33,

    color: "#6BA9A7",

    fontFamily:
      "JosefinSans_400Regular",

    marginBottom: 10,
  },

  subtitle: {
    textAlign: "center",

    color: "#333",

    fontSize: 15,

    fontFamily:
      "JosefinSans_400Regular",

    marginBottom: 60,

    maxWidth: 250,
  },

  buttonContainer: {
    width: 260,
  },

});