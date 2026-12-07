import { router } from "expo-router";
import React, { useState } from "react";
import { Alert } from "react-native";

import {
    StyleSheet,
    Text,
    TextInput,
    TouchableOpacity,
    View,
} from "react-native";

import DateTimePicker from "@react-native-community/datetimepicker";

import { MaterialCommunityIcons } from "@expo/vector-icons";

import AuthButton from "../../components/AuthButton";
import AuthInput from "../../components/AuthInput";
import AuthStepper from "../../components/AuthStepper";

import { COLORS } from "../../constants/colors";

import { useRegisterStore } from "../../store/registerStore";

export default function Personal() {

  const {
    name,
    dob,
    phone,
    setName,
    setDob,
    setPhone,
  } = useRegisterStore();

  const [showDatePicker, setShowDatePicker] =
    useState(false);

  return (
    <View style={styles.container}>

      <Text style={styles.title}>
        Create Account
      </Text>

      <AuthStepper step={1} />

      <AuthInput
        placeholder="Name"
        value={name}
        onChangeText={setName}
      />

      <View style={styles.dobContainer}>
        <TextInput
          style={styles.dobInput}
          value={dob}
          placeholder="Date of Birth"
          editable={false}
        />

        <TouchableOpacity
          onPress={() => setShowDatePicker(true)}
        >
          <MaterialCommunityIcons
            name="calendar-month-outline"
            size={24}
            color="#808080"
          />
        </TouchableOpacity>
      </View>

      {showDatePicker && (
        <DateTimePicker
          value={new Date()}
          mode="date"
          display="default"
          maximumDate={new Date()}
          onChange={(event, selectedDate) => {
            setShowDatePicker(false);

            if (selectedDate) {
              const formattedDate =
                selectedDate
                  .toISOString()
                  .split("T")[0];

              setDob(formattedDate);
            }
          }}
        />
      )}

      <AuthInput
        placeholder="Phone Number"
        value={phone}
        onChangeText={setPhone}
      />

      <AuthButton
        title="Next →"
        onPress={() => {

            if (!name.trim()) {
            Alert.alert(
                "Missing Name",
                "Please enter your name."
            );
            return;
            }

            if (!dob) {
            Alert.alert(
                "Missing Date of Birth",
                "Please select your date of birth."
            );
            return;
            }

            if (!phone.trim()) {
            Alert.alert(
                "Missing Phone Number",
                "Please enter your phone number."
            );
            return;
            }

            router.push("/auth/password");

        }}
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

  dobContainer: {
    width: 260,
    height: 42,

    borderWidth: 1,
    borderColor: "#D9D9D9",

    borderRadius: 4,
    backgroundColor: "#FFFFFF",

    paddingHorizontal: 12,

    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",

    marginBottom: 16,
  },

  dobInput: {
    flex: 1,
    fontFamily: "PlayfairDisplay-Regular",
  },
});
