import React from "react";
import {
    StyleSheet,
    Text,
    TouchableOpacity,
    View,
} from "react-native";

type Props = {
  active: string;
  setActive: (
    module: string
  ) => void;
};

export default function ModuleSwitcher({
  active,
  setActive,
}: Props) {

  return (
    <View style={styles.container}>

      <TouchableOpacity
        style={[
          styles.button,
          active === "clinical" &&
            styles.active,
        ]}
        onPress={() =>
          setActive("clinical")
        }
      >
        <Text>🏥</Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={[
          styles.button,
          active === "communication" &&
            styles.active,
        ]}
        onPress={() =>
          setActive("communication")
        }
      >
        <Text>💬</Text>
      </TouchableOpacity>

    </View>
  );
}

const styles = StyleSheet.create({

  container: {
    flexDirection: "row",
    justifyContent: "space-around",

    marginTop: 20,

    borderWidth: 1,
    borderRadius: 30,

    padding: 10,
  },

  button: {
    paddingHorizontal: 25,
  },

  active: {
    backgroundColor: "#E6F3F2",
    borderRadius: 20,
  },

});