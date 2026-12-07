import { StyleSheet, Text, TouchableOpacity, View } from "react-native";

import React, { useState } from "react";
import AuthButton from "../../components/AuthButton";
import AuthStepper from "../../components/AuthStepper";
import { COLORS } from "../../constants/colors";

export default function Terms() {
  const [agreed, setAgreed] =
  useState(false);
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Create Account</Text>

      <AuthStepper step={3} />

      <View style={styles.card}>
        <Text style={styles.heading}>
          Terms and conditions
        </Text>

        <View style={styles.termsBox}></View>

       <TouchableOpacity
            style={[styles.agreeButton, agreed && styles.activeAgree]}
            onPress={() => {
              setAgreed(!agreed);
            }}
            >
            <Text style={styles.agreeText}>
                I Agree
            </Text>
            </TouchableOpacity>
      </View>

      <View style={styles.nextContainer}>
        <AuthButton
          title="Next →"
          onPress={() => {
            console.log("Registration Complete");
          }}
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
  },

  agreeButton: {
    width: 110,
    height: 34,

    backgroundColor: "#E7DDCB",

    borderRadius: 18,

    justifyContent: "center",
    alignItems: "center",

    marginTop: 15,
  },

  agreeText: {
    fontFamily: "PlayfairDisplay-Regular",
    color: "#5D5D5D",
    fontSize: 13,
  },

  nextContainer: {
    marginTop: 25,
  },

  activeAgree: {
  backgroundColor: "#75B0AE",
},
});