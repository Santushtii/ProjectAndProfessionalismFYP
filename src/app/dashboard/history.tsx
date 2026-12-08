import {
    ScrollView,
    StyleSheet,
    Text,
    View,
} from "react-native";

import React from "react";
import DashboardLayout from "../../components/DashboardLayout";

export default function History() {

  const history = [
    {
      date:
        "2027-01-03",
      action:
        "Postpartum Day 3 Visit",
    },
    {
      date:
        "2027-01-10",
      action:
        "Nutrition Session",
    },
    {
      date:
        "2027-01-21",
      action:
        "Postpartum Week 1 Checkup",
    },
  ];

  return (
    <DashboardLayout
      active="History"
    >

      <ScrollView>

        {history.map(
          (item, index) => (

            <View
              key={index}
              style={styles.card}
            >

              <Text
                style={
                  styles.date
                }
              >
                {item.date}
              </Text>

              <Text>
                {item.action}
              </Text>

            </View>

          )
        )}

      </ScrollView>

    </DashboardLayout>
  );
}

const styles = StyleSheet.create({

  card: {
    backgroundColor: "#FFF",
    padding: 15,
    borderRadius: 12,
    marginBottom: 15,
  },

  date: {
    fontWeight: "bold",
    marginBottom: 5,
  },

});