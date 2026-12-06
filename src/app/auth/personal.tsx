import { router } from "expo-router";
import { StyleSheet, Text, View } from "react-native";
import { useRegisterStore } from "../../store/registerStore";

import React from "react";
import AuthButton from "../../components/AuthButton";
import AuthInput from "../../components/AuthInput";
import AuthStepper from "../../components/AuthStepper";
import { COLORS } from "../../constants/colors";

export default function Personal() {
    const {
        name,
        dob,
        phone,
        setName,
        setDob,
        setPhone,
        } = useRegisterStore();

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Create Account</Text>

      <AuthStepper step={1} />

        <AuthInput
        placeholder="Name"
        value={name}
        onChangeText={setName}
        />

        <AuthInput
        placeholder="DOB"
        value={dob}
        onChangeText={setDob}
        />

        <AuthInput
        placeholder="Phone Number"
        value={phone}
        onChangeText={setPhone}
        />
      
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