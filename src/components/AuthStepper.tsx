import { MaterialCommunityIcons } from "@expo/vector-icons";
import React from "react";
import { StyleSheet, Text, View } from "react-native";

type Props = {
  step: number;
};

export default function AuthStepper({ step }: Props) {
  const activeColor = "#6BA9A7";
  const inactiveColor = "#8D8D8D";

  return (
    <View style={styles.wrapper}>
      <View style={styles.row}>
        
        {/* Profile */}
        <View style={styles.stepContainer}>
          <View
            style={[
              styles.circle,
              {
                backgroundColor:
                  step >= 1 ? activeColor : inactiveColor,
              },
            ]}
          >
            <MaterialCommunityIcons
              name="account-circle-outline"
              size={19}
              color="#4F4A4A"
            />
          </View>

          <Text
            style={[
              styles.label,
              step === 1 && styles.activeLabel,
            ]}
          >
            profile
          </Text>
        </View>

        <View
          style={[
            styles.line,
            step >= 2 && styles.activeLine,
          ]}
        />

        {/* OTP */}
        <View style={styles.stepContainer}>
          <View
            style={[
              styles.circle,
              {
                backgroundColor:
                  step >= 2 ? activeColor : inactiveColor,
              },
            ]}
          >
            <MaterialCommunityIcons
              name="sync"
              size={19}
              color="#4F4A4A"
            />
          </View>

          <Text
            style={[
              styles.label,
              step === 2 && styles.activeLabel,
            ]}
          >
            OTP
          </Text>
        </View>

        <View
          style={[
            styles.line,
            step >= 3 && styles.activeLine,
          ]}
        />

        {/* Preferences */}
        <View style={styles.stepContainer}>
          <View
            style={[
              styles.circle,
              {
                backgroundColor:
                  step >= 3 ? activeColor : inactiveColor,
              },
            ]}
          >
            <MaterialCommunityIcons
              name="tune"
              size={19}
              color="#4F4A4A"
            />
          </View>

          <Text
            style={[
              styles.label,
              step === 3 && styles.activeLabel,
            ]}
          >
            role
          </Text>
        </View>

      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    width: "100%",
    marginTop: 50,
    marginBottom: 79,
  },

  row: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
  },

  stepContainer: {
    alignItems: "center",
  },

  circle: {
    width: 54,
    height: 54,
    borderRadius: 27,
    justifyContent: "center",
    alignItems: "center",
  },

  line: {
    width: 50,
    height: 4,
    backgroundColor: "#8D8D8D",
    marginBottom: 25,
  },

  activeLine: {
    backgroundColor: "#6BA9A7",
    height: 4,
  },

  label: {
    marginTop: 8,
    fontSize: 16,
    color: "#8D8D8D",
    fontFamily: "PlayfairDisplay-Regular",
  },

  activeLabel: {
    color: "#4F4A4A",
  },
});