import React, { useState } from "react";
import {
  Alert,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";

import { router } from "expo-router";

import AuthButton from "../../components/AuthButton";
import AuthStepper from "../../components/AuthStepper";
import { COLORS } from "../../constants/colors";

import { registerUser } from "../../services/authService";
import { useRegisterStore } from "../../store/registerStore";

export default function Terms() {
  const [loading, setLoading] = useState(false);

  const [agreed, setAgreed] = useState(false);

  const {
    name,
    dob,
    phone,
    password,
    preference,
  } = useRegisterStore();

  const handleRegistration = async () => {

    if (loading) return;

    if (!agreed) {
      Alert.alert(
        "Agreement Required",
        "Please agree to the Terms and Conditions before creating your account."
      );
      return;
    }

    try {

      setLoading(true);

      const response = await registerUser({
        name,
        dob,
        phone,
        password,
        preference,
      });

      console.log(
        "Registration Success:",
        response.data
      );

      Alert.alert(
        "Registration Successful",
        "Your account has been created successfully.",
        [
          {
            text: "Continue",
            onPress: () =>
              router.push("/auth/success"),
          },
        ]
      );

    } catch (error: any) {

       console.log("FULL ERROR", error);

      Alert.alert(
        "Registration Failed",
        JSON.stringify(error.message)
      );

    } finally {

      setLoading(false);

    }
  };

  return (
    <View style={styles.container}>

      <Text style={styles.title}>
        Create Account
      </Text>

      <AuthStepper step={3} />

      <View style={styles.card}>

        <Text style={styles.heading}>
          Terms and Conditions
        </Text>

        <View style={styles.termsBox}>
          <Text style={styles.placeholderText}>
            Terms and Conditions will be displayed here.
          </Text>
        </View>

        <TouchableOpacity
          style={[
            styles.agreeButton,
            agreed && styles.activeAgree,
          ]}
          onPress={() => setAgreed(true)}
        >
          <Text style={styles.agreeText}>
            {agreed
              ? "✓ Agreed"
              : "I Agree"}
          </Text>
        </TouchableOpacity>

      </View>

      <View style={styles.nextContainer}>
        <AuthButton
          title={
            loading
              ? "Creating..."
              : "Create Account"
          }
          onPress={handleRegistration}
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
    fontSize: 34,
    fontFamily: "PlayfairDisplay-Regular",
    marginBottom: 20,
    alignSelf: "flex-start",
    marginLeft: 30,
  },

  card: {
    width: 290,
    height: 340,

    backgroundColor: "#FFFFFF",

    borderRadius: 18,

    alignItems: "center",

    paddingTop: 25,

    shadowColor: "#000",
    shadowOpacity: 0.15,
    shadowRadius: 8,
    elevation: 4,
  },

  heading: {
    fontSize: 15,
    color: "#6C908D",
    fontFamily: "PlayfairDisplay-Regular",
    marginBottom: 20,
  },

  termsBox: {
    width: 230,
    height: 180,

    justifyContent: "center",
    alignItems: "center",
  },

  placeholderText: {
    color: "#999",
    textAlign: "center",
    paddingHorizontal: 10,
  },

  agreeButton: {
    width: 140,
    height: 40,

    backgroundColor: "#E7DDCB",

    borderRadius: 20,

    justifyContent: "center",
    alignItems: "center",

    marginTop: 10,
  },

  activeAgree: {
    backgroundColor: "#75B0AE",
  },

  agreeText: {
    fontFamily: "PlayfairDisplay-Regular",
    fontSize: 14,
    color: "#FFFFFF",
  },

  nextContainer: {
    marginTop: 25,
  },
});