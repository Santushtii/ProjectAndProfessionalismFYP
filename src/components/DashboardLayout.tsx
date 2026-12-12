import React from "react";

import {
  Alert,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";

import { router } from "expo-router";

import { clearSession } from "../services/session";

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

  const handleLogout = () => {

    Alert.alert(
      "Log Out",
      "Are you sure you want to log out?",
      [
        {
          text: "Cancel",
          style: "cancel",
        },
        {
          text: "Log Out",

          style: "destructive",

          onPress: async () => {

            await clearSession();

            router.replace("/");
          },
        },
      ]
    );

  };

  return (
    <View style={styles.container}>

      <View style={styles.header}>

        <View style={styles.headerRow}>

          <Text style={styles.title}>
            MOSAIC
          </Text>

          <TouchableOpacity
            style={styles.logoutButton}
            onPress={handleLogout}
          >
            <Text style={styles.logoutText}>
              Logout
            </Text>
          </TouchableOpacity>

        </View>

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
    backgroundColor: "#FFFFFF",
  },

  header: {
    marginTop: 60,
    paddingHorizontal: 20,
  },

  headerRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },

  title: {
    fontSize: 28,
    fontFamily: "JosefinSans_400Regular",
    color: "#6BA9A7",
  },

  logoutButton: {
    backgroundColor: "#FDEAEA",

    paddingHorizontal: 15,
    paddingVertical: 8,

    borderRadius: 8,
  },

  logoutText: {
    color: "#D9534F",
    fontWeight: "bold",
  },

  tabs: {
    flexDirection: "row",
    justifyContent: "space-around",

    marginTop: 25,
    marginHorizontal: 10,

    borderBottomWidth: 1,
    borderBottomColor: "#E5E5E5",

    paddingBottom: 12,
  },

  tab: {
    fontSize: 13,
    color: "#666",
  },

  activeTab: {
    color: "#6BA9A7",
    fontWeight: "bold",

    textDecorationLine: "underline",
  },

  content: {
    flex: 1,
    padding: 20,
  },

});