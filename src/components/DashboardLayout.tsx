import {
    StyleSheet,
    Text,
    TouchableOpacity,
    View,
} from "react-native";

import { router } from "expo-router";
import React from "react";

type Props = {
  active:
    | "General"
    | "Care Episodes"
    | "Health Record"
    | "History";

  children: React.ReactNode;
};

export default function DashboardLayout({
  active,
  children,
}: Props) {

  return (
    <View style={styles.container}>

      <View style={styles.header}>

        <Text style={styles.title}>
          MOSAIC
        </Text>

      </View>

      <View style={styles.tabs}>

        <TouchableOpacity
          onPress={() =>
            router.replace(
              "/dashboard/general"
            )
          }
        >
          <Text
            style={[
              styles.tab,
              active === "General" &&
                styles.activeTab,
            ]}
          >
            General
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          onPress={() =>
            router.replace(
              "/dashboard/careEpisodes"
            )
          }
        >
          <Text
            style={[
              styles.tab,
              active ===
                "Care Episodes" &&
                styles.activeTab,
            ]}
          >
            Care Episodes
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          onPress={() =>
            router.replace(
              "/dashboard/healthRecord"
            )
          }
        >
          <Text
            style={[
              styles.tab,
              active ===
                "Health Record" &&
                styles.activeTab,
            ]}
          >
            Health Record
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          onPress={() =>
            router.replace(
              "/dashboard/history"
            )
          }
        >
          <Text
            style={[
              styles.tab,
              active === "History" &&
                styles.activeTab,
            ]}
          >
            History
          </Text>
        </TouchableOpacity>

      </View>

      <View style={styles.content}>
        {children}
      </View>

    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F5F5F5",
  },

  header: {
    marginTop: 60,
    alignItems: "center",
  },

  logoText: {
    color: "#FFF",
    fontSize: 24,
    fontWeight: "bold",
  },

  title: {
    marginTop: 10,
    fontSize: 24,
    fontFamily:
      "PlayfairDisplay-Regular",
  },

  tabs: {
    flexDirection: "row",
    justifyContent: "space-around",
    marginTop: 30,
    marginHorizontal: 10,
  },

  tab: {
    fontSize: 12,
    color: "#555",
  },

  activeTab: {
    color: "#75B0AE",
    fontWeight: "bold",
    textDecorationLine: "underline",
  },

  content: {
    flex: 1,
    padding: 20,
  },
});