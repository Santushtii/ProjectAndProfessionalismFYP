import {
    ScrollView,
    StyleSheet,
    Text,
    View,
} from "react-native";

import React from "react";
import DashboardLayout from "../../components/DashboardLayout";

export default function HealthRecord() {

  return (
    <DashboardLayout
      active="Health Record"
    >

      <ScrollView>

        <View style={styles.card}>
          <Text>
            ✓ Blood Pressure Checked
          </Text>
        </View>

        <View style={styles.card}>
          <Text>
            ✓ Temperature Checked
          </Text>
        </View>

        <View style={styles.card}>
          <Text>
            ✓ Breastfeeding Assessed
          </Text>
        </View>

        <View style={styles.card}>
          <Text>
            ✓ Baby Weight Recorded
          </Text>
        </View>

        <View style={styles.card}>
          <Text>
            □ Mental Wellbeing Assessment
          </Text>
        </View>

        <View style={styles.card}>
          <Text>
            □ Family Planning Discussion
          </Text>
        </View>

      </ScrollView>

    </DashboardLayout>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: "#FFF",
    padding: 15,
    borderRadius: 12,
    marginBottom: 10,
  },
});