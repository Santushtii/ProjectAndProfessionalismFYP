import React from "react";

import {
  StyleSheet,
  Text,
  TouchableOpacity,
} from "react-native";

type Props = {
  title: string;

  onPress: () => void;

  outlined?: boolean;
};

export default function AuthButton({
  title,
  onPress,
  outlined = false,
}: Props) {

  return (

    <TouchableOpacity
      style={[
        styles.button,
        outlined &&
          styles.outlinedButton,
      ]}
      onPress={onPress}
    >

      <Text
        style={[
          styles.text,
          outlined &&
            styles.outlinedText,
        ]}
      >
        {title}
      </Text>

    </TouchableOpacity>

  );
}

const styles = StyleSheet.create({

  button: {
    width: 260,
    height: 50,
    backgroundColor: "#6BA9A7",
    borderRadius: 12,
    justifyContent: "center",
    alignItems: "center",
  },

  outlinedButton: {
  backgroundColor: "#FFFFFF",
  borderWidth: 1.5,
  borderColor: "#6BA9A7",
},

outlinedText: {
  color: "#6BA9A7",
},

  text: {
    color: "#F6E8D0",
    fontSize: 18,
    fontFamily:"PlayfairDisplay-Bold",
  },
});