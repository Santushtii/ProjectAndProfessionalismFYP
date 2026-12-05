import { router } from "expo-router";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";

import AuthButton from "../../components/AuthButton";
import AuthStepper from "../../components/AuthStepper";
import { COLORS } from "../../constants/colors";

export default function Preferences() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Create Account</Text>

      <AuthStepper step={3} />

      <View style={styles.card}>
        <Text style={styles.question}>
          What are your expectations
        </Text>

        <Text style={styles.question}>
          from the app?
        </Text>

        <TouchableOpacity style={styles.option}>
          <Text style={styles.optionText}>
            Ethical Care
          </Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.option}>
          <Text style={styles.optionText}>
            Medical Care
          </Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.option}>
          <Text style={styles.optionText}>
            Spiritual Care
          </Text>
        </TouchableOpacity>
      </View>

      <View style={styles.nextButton}>
        <AuthButton
          title="Next →"
          onPress={() => router.push("/auth/terms")}
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
    alignItems: "center",
    paddingTop: 80,
  },

  title: {
    fontSize: 34,
    fontFamily: "PlayfairDisplay-Regular",
    marginBottom: 20,
    alignSelf: "flex-start",
    marginLeft: 30,
  },

  card: {
    width: 280,
    backgroundColor: "#FFFFFF",
    borderRadius: 18,

    paddingVertical: 25,
    paddingHorizontal: 20,

    shadowColor: "#000",
    shadowOpacity: 0.15,
    shadowRadius: 8,
    elevation: 4,

    alignItems: "center",
  },

  question: {
    fontFamily: "PlayfairDisplay-Regular",
    fontSize: 14,
    color: "#6C908D",
  },

  option: {
    width: 180,
    height: 34,

    backgroundColor: "#E9E9E9",

    borderRadius: 18,

    justifyContent: "center",
    alignItems: "center",

    marginTop: 12,
  },

  optionText: {
    fontFamily: "PlayfairDisplay-Regular",
    fontSize: 13,
    color: "#555",
  },

  nextButton: {
    marginTop: 25,
  },
});