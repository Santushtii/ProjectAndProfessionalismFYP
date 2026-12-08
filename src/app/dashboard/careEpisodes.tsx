import {
    ScrollView,
    StyleSheet,
    Text,
    View,
} from "react-native";

import React from "react";
import DashboardLayout from "../../components/DashboardLayout";

export default function CareEpisodes() {

  const episodes = [
    {
      title:
        "Pregnancy Registration",
      status:
        "Completed",
    },
    {
      title:
        "Delivery",
      status:
        "Completed",
    },
    {
      title:
        "Postpartum Day 3",
      status:
        "Completed",
    },
    {
      title:
        "Postpartum Week 1",
      status:
        "Upcoming",
    },
    {
      title:
        "Postpartum Week 6",
      status:
        "Upcoming",
    },
  ];

  return (
    <DashboardLayout
      active="Care Episodes"
    >

      <ScrollView>

        {episodes.map(
          (episode, index) => (

            <View
              key={index}
              style={styles.item}
            >

              <View
                style={styles.dot}
              />

              <View
                style={
                  styles.content
                }
              >

                <Text
                  style={
                    styles.title
                  }
                >
                  {episode.title}
                </Text>

                <Text>
                  {
                    episode.status
                  }
                </Text>

              </View>

            </View>

          )
        )}

      </ScrollView>

    </DashboardLayout>
  );
}

const styles = StyleSheet.create({

  item: {
    flexDirection: "row",
    marginBottom: 20,
  },

  dot: {
    width: 16,
    height: 16,
    borderRadius: 8,
    backgroundColor:
      "#75B0AE",
    marginTop: 3,
    marginRight: 12,
  },

  content: {
    flex: 1,
  },

  title: {
    fontWeight: "bold",
  },

});