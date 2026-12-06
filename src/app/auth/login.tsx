import React from "react";
import { StyleSheet, Text, View } from "react-native";
import AuthButton from "../../components/AuthButton";
import AuthInput from "../../components/AuthInput";
import { COLORS } from "../../constants/colors";

export default function Login() {
  const handleLogin = () => {
    console.log("Login");
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Log In</Text>

      <View style={styles.form}>
        <AuthInput placeholder="Phone Number" />

        <AuthInput
          placeholder="Password"
          secureTextEntry
        />

        <View style={styles.buttonContainer}>
          <AuthButton
            title="Proceed →"
            onPress={handleLogin}
          />
        </View>
      </View>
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
    fontSize: 22,
    marginBottom: 60,
    alignSelf: "flex-start",
    marginLeft: 40,
  },

  form: {
    width: "100%",
    alignItems: "center",
  },

  buttonContainer: {
    marginTop: 40,
  },
});