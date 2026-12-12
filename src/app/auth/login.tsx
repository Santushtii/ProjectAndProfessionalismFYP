import React, { useState } from "react";

import {
  Alert,
  StyleSheet,
  Text,
  View,
} from "react-native";

import { router } from "expo-router";

import AuthButton from "../../components/AuthButton";
import AuthInput from "../../components/AuthInput";

import { COLORS } from "../../constants/colors";

import { loginUser } from "../../services/authService";
import { saveSession } from "../../services/session";

export default function Login() {
  const [phone, setPhone] =
    useState("");

  const [password, setPassword] =
    useState("");

  const [loading, setLoading] =
    useState(false);

  const handleLogin = async () => {

    if (loading) return;

    if (!phone.trim()) {
      Alert.alert(
        "Missing Phone Number",
        "Please enter your phone number."
      );
      return;
    }

    if (!/^[0-9]+$/.test(phone)) {
      Alert.alert(
        "Invalid Phone Number",
        "Phone number can contain only digits."
      );
      return;
    }

    if (phone.length < 10) {
      Alert.alert(
        "Invalid Phone Number",
        "Please enter a valid phone number."
      );
      return;
    }

    if (!password.trim()) {
      Alert.alert(
        "Missing Password",
        "Please enter your password."
      );
      return;
    }

    try {

      setLoading(true);

      const response =
        await loginUser({
          phone: phone.trim(),
          password,
        });

      console.log(
        "Login Success:",
        response.data
      );

      await saveSession({
        id:
          response.data.user.id,
        phone:
          response.data.user.phone,
      });

      Alert.alert(
        "Login Successful",
        "Welcome back to Mosaic.",
        [
          {
            text: "Continue",
            onPress: () =>
              router.replace(
                "/dashboard/general"
              ),
          },
        ]
      );

    } catch (error: any) {

      console.log(
        "Login Error:",
        error?.response?.data || error
      );

      Alert.alert(
        "Login Failed",
        error?.response?.data?.message ||
        "Unable to login."
      );

    } finally {

      setLoading(false);

    }

  };

  return (
    <View style={styles.container}>

      <Text style={styles.title}>
        Log In
      </Text>

      <View style={styles.form}>

        <AuthInput
          placeholder="Phone Number"
          value={phone}
          onChangeText={setPhone}
        />

        <AuthInput
          placeholder="Password"
          value={password}
          onChangeText={setPassword}
          secureTextEntry
        />

        <View style={styles.buttonContainer}>

          <AuthButton
            title={
              loading
                ? "Logging In..."
                : "Proceed →"
            }
            onPress={handleLogin}
          />

        </View>

      </View>

    </View>
  );
}

const styles = StyleSheet.create({

  container: {
    flex: 1,
    backgroundColor:
      COLORS.background,
    paddingTop: 80,
    alignItems: "center",
  },

  title: {
    fontSize: 27,
    fontFamily:
      "PlayfairDisplay-Regular",
    marginBottom: 60,
  },

  form: {
    width: "100%",
    alignItems: "center",
    marginTop: 80,
  },

  buttonContainer: {
    marginTop: 40,
  },

});