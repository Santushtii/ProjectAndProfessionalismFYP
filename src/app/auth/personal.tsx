import { router } from "expo-router";
import { StyleSheet, Text, View } from "react-native";

import AuthButton from "../../components/AuthButton";
import AuthInput from "../../components/AuthInput";
import AuthStepper from "../../components/AuthStepper";
import { COLORS } from "../../constants/colors";

export default function Personal() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Create Account</Text>

      <AuthStepper step={1} />

      <AuthInput placeholder="Name" />
      <AuthInput placeholder="DOB" />
      <AuthInput placeholder="Phone Number" />

      <AuthButton
        title="Next →"
        onPress={() => router.push("/auth/password")}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
    paddingTop: 80,
    alignItems: "center",
  },

  title: {
    fontFamily: "PlayfairDisplay-Regular",
    fontSize: 27,
    marginBottom: 25,
  },
});