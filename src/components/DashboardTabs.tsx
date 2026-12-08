import React from "react";
import {
    StyleSheet,
    Text,
    TouchableOpacity,
    View,
} from "react-native";

type Props = {
  active: string;
  onChange: (tab: string) => void;
};

export default function DashboardTabs({
  active,
  onChange,
}: Props) {

  const tabs = [
    "General",
    "Care Episodes",
    "Health Record",
    "History",
  ];

  return (
    <View style={styles.row}>
      {tabs.map((tab) => (
        <TouchableOpacity
          key={tab}
          onPress={() => onChange(tab)}
          style={[
            styles.tab,
            active === tab &&
            styles.activeTab,
          ]}
        >
          <Text
            style={[
              styles.text,
              active === tab &&
              styles.activeText,
            ]}
          >
            {tab}
          </Text>
        </TouchableOpacity>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({

  row: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginHorizontal: 10,
  },

  tab: {
    paddingVertical: 8,
    paddingHorizontal: 10,
  },

  activeTab: {
    borderBottomWidth: 2,
    borderColor: "#75B0AE",
  },

  text: {
    fontSize: 12,
  },

  activeText: {
    color: "#75B0AE",
    fontWeight: "bold",
  },

});