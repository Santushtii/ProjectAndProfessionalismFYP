import { router } from "expo-router";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";

import { useRegisterStore } from "@/store/registerStore";
import React from "react";
import AuthButton from "../../components/AuthButton";
import AuthStepper from "../../components/AuthStepper";
import { COLORS } from "../../constants/colors";

export default function Preferences() {
    const {
        preference,
        setPreference,
        } = useRegisterStore();

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Create Account</Text>

      <AuthStepper step={3} />

      <View style={styles.card}>
        <Text style={styles.question}>
          What role are you signing up for?
        </Text>

        <TouchableOpacity
            style={[
                styles.option,
                preference === "Clinical Care" &&
                styles.selectedOption,
            ]}
            onPress={() =>
                setPreference("Clinical Care")
            }
            >
            <Text style={styles.optionText}>
                Clinical Care
            </Text>
            </TouchableOpacity>
        
        <TouchableOpacity
            style={[
                styles.option,
                preference === "Emotional Support" &&
                styles.selectedOption,
            ]}
            onPress={() =>
                setPreference("Emotional Support")
            }
            >
            <Text style={styles.optionText}>
                Emotional Support
            </Text>
            </TouchableOpacity>
      </View>

      <View style={styles.nextButton}>
        <AuthButton
          title="Next →"
          onPress={() => router.push("/auth/terms")}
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
    fontSize: 27,
    fontFamily: "PlayfairDisplay-Regular",
    marginBottom: 20,
  },

  card: {
    width: 280,
    backgroundColor: "#FFFFFF",
    borderRadius: 18,

    paddingVertical: 20,
    paddingHorizontal: 10,

    shadowColor: "#000",
    shadowOpacity: 0.15,
    shadowRadius: 8,
    elevation: 4,

    alignItems: "center",
  },

  question: {
    fontFamily: "PlayfairDisplay-Regular",
    fontSize: 14,
    color: "#6C908D",
  },

  option: {
    width: 190,
    height: 44,

    backgroundColor: "#E9E9E9",

    borderRadius: 18,

    justifyContent: "center",
    alignItems: "center",

    marginTop: 12,
  },

  optionText: {
    fontFamily: "PlayfairDisplay-Regular",
    fontSize: 14,
    color: "#555",
  },

  selectedOption: {
  backgroundColor: "#75B0AE",
},

  nextButton: {
    marginTop: 25,
  },
});