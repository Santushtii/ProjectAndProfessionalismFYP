import { MaterialCommunityIcons } from "@expo/vector-icons";
import React from "react";
import { StyleSheet, Text, View } from "react-native";
import { COLORS } from "../../constants/colors";

export default function Success() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>
        Registration{"\n"}Successful
      </Text>

      <View style={styles.outerCircle}>
        <View style={styles.innerCircle}>
          <MaterialCommunityIcons
            name="check"
            size={42}
            color="#FFFFFF"
          />
        </View>
      </View>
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

  title: {
    textAlign: "center",
    fontSize: 36,
    color: "#75B0AE",
    fontFamily: "PlayfairDisplay-Regular",
    lineHeight: 48,
    marginBottom: 50,
  },

  outerCircle: {
    width: 130,
    height: 130,
    borderRadius: 65,
    borderWidth: 2,
    borderColor: "#D2D2D2",
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#F5F5F5",
  },

  innerCircle: {
    width: 54,
    height: 54,
    borderRadius: 27,
    backgroundColor: "#75B0AE",
    justifyContent: "center",
    alignItems: "center",
  },
});