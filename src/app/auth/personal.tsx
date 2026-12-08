import { router } from "expo-router";
import React, { useState } from "react";

import {
  Alert,
  Modal,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";

import { MaterialCommunityIcons } from "@expo/vector-icons";
import { Picker } from "@react-native-picker/picker";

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

  const [showDOBModal, setShowDOBModal] =
    useState(false);

  const [day, setDay] = useState("1");
  const [month, setMonth] = useState("01");
  const [year, setYear] = useState("2000");

  return (
    <View style={styles.container}>
      <Text style={styles.title}>
        Create Account
      </Text>

      <AuthStepper step={1} />

      <AuthInput
        placeholder="Full Name"
        value={name}
        onChangeText={setName}
      />

      <TouchableOpacity
        style={styles.dobContainer}
        onPress={() => setShowDOBModal(true)}
      >
        <TextInput
          style={styles.dobInput}
          value={dob}
          placeholder="Date of Birth"
          editable={false}
        />

        <MaterialCommunityIcons
          name="calendar-month-outline"
          size={24}
          color="#808080"
        />
      </TouchableOpacity>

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
              "Please enter your full name."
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

          if (phone.length < 10) {
            Alert.alert(
              "Invalid Phone Number",
              "Please enter a valid phone number."
            );
            return;
          }

          router.push("/auth/password");
        }}
      />

      <Modal
        visible={showDOBModal}
        animationType="slide"
        transparent
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalContainer}>

            <Text style={styles.modalTitle}>
              Select Date of Birth
            </Text>

            <View style={styles.pickerRow}>
              <Picker
                selectedValue={day}
                style={styles.picker}
                onValueChange={setDay}
              >
                {Array.from(
                  { length: 31 },
                  (_, i) => (
                    <Picker.Item
                      key={i + 1}
                      label={`${i + 1}`}
                      value={`${i + 1}`}
                    />
                  )
                )}
              </Picker>

              <Picker
                selectedValue={month}
                style={styles.picker}
                onValueChange={setMonth}
              >
                <Picker.Item label="Jan" value="01" />
                <Picker.Item label="Feb" value="02" />
                <Picker.Item label="Mar" value="03" />
                <Picker.Item label="Apr" value="04" />
                <Picker.Item label="May" value="05" />
                <Picker.Item label="Jun" value="06" />
                <Picker.Item label="Jul" value="07" />
                <Picker.Item label="Aug" value="08" />
                <Picker.Item label="Sep" value="09" />
                <Picker.Item label="Oct" value="10" />
                <Picker.Item label="Nov" value="11" />
                <Picker.Item label="Dec" value="12" />
              </Picker>

              <Picker
                selectedValue={year}
                style={styles.picker}
                onValueChange={setYear}
              >
                {Array.from(
                  { length: 80 },
                  (_, i) => {
                    const y =
                      new Date().getFullYear() - i;

                    return (
                      <Picker.Item
                        key={y}
                        label={`${y}`}
                        value={`${y}`}
                      />
                    );
                  }
                )}
              </Picker>
            </View>

            <View style={styles.modalButtons}>
              <TouchableOpacity
                onPress={() =>
                  setShowDOBModal(false)
                }
              >
                <Text style={styles.cancelText}>
                  Cancel
                </Text>
              </TouchableOpacity>

              <TouchableOpacity
                onPress={() => {
                  const formattedDOB =
                    `${year}-${month}-${day.padStart(
                      2,
                      "0"
                    )}`;

                  setDob(formattedDOB);

                  setShowDOBModal(false);
                }}
              >
                <Text style={styles.doneText}>
                  Done
                </Text>
              </TouchableOpacity>
            </View>

          </View>
        </View>
      </Modal>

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
    color: "#000",
    fontFamily: "PlayfairDisplay-Regular",
  },

  modalOverlay: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.4)",
    justifyContent: "center",
    alignItems: "center",
  },

  modalContainer: {
    width: 330,
    backgroundColor: "#FFFFFF",
    borderRadius: 16,
    padding: 20,
  },

  modalTitle: {
    textAlign: "center",
    fontSize: 18,
    fontFamily: "PlayfairDisplay-Regular",
    marginBottom: 15,
  },

  pickerRow: {
    flexDirection: "row",
    justifyContent: "space-between",
  },

  picker: {
    width: 90,
  },

  modalButtons: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginTop: 20,
  },

  cancelText: {
    color: "#888",
    fontSize: 16,
  },

  doneText: {
    color: "#75B0AE",
    fontSize: 16,
    fontWeight: "bold",
  },
});