import { Text, View } from "react-native";

import React from "react";
import DashboardLayout from "../../components/DashboardLayout";

export default function General() {

  return (

    <DashboardLayout
      active="General"
    >

      <View>

        <Text>
          Upcoming Care Episode
        </Text>

        <Text>
          January 21, 2027
        </Text>

      </View>

    </DashboardLayout>

  );
}