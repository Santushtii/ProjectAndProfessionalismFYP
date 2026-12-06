import { MaterialCommunityIcons } from "@expo/vector-icons";
import React from "react";
import { StyleSheet, Text, View } from "react-native";

type Props = {
  step: number;
};

export default function AuthStepper({ step }: Props) {
  const activeColor = "#E7DDCB";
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
              size={34}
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
              size={34}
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
              size={34}
              color="#4F4A4A"
            />
          </View>

          <Text
            style={[
              styles.label,
              step === 3 && styles.activeLabel,
            ]}
          >
            info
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
    marginBottom: 70,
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
    borderWidth: 3,
    borderColor: "#CFC4B3",
  },

  line: {
    width: 50,
    height: 4,
    backgroundColor: "#8D8D8D",
    marginBottom: 25,
  },

  activeLine: {
    backgroundColor: "#CFC4B3",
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