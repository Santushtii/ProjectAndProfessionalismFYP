import React from "react";
import { StyleSheet, Text, View } from "react-native";

export default function DashboardHeader() {
  return (
    <View style={styles.container}>
      <View style={styles.logo}>
        <Text style={styles.logoText}>
          Mosaic
        </Text>
      </View>

      <Text style={styles.title}>
        Dashboard
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginTop: 50,
    marginBottom: 20,
  },

  logo: {
    width: 60,
    height: 60,
    backgroundColor: "#75B0AE",
    borderRadius: 30,

    justifyContent: "center",
    alignItems: "center",

    alignSelf: "center",
  },

  logoText: {
    color: "#FFF",
    fontWeight: "bold",
  },

  title: {
    marginTop: 10,
    fontSize: 22,
    textAlign: "center",
  },
});