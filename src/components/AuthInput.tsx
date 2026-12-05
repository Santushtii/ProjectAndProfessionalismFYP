import { StyleSheet, TextInput } from "react-native";

export default function AuthInput({
  placeholder,
  secureTextEntry = false,
}: {
  placeholder: string;
  secureTextEntry?: boolean;
}) {
  return (
    <TextInput
      placeholder={placeholder}
      style={styles.input}
      secureTextEntry={secureTextEntry}
    />
  );
}

const styles = StyleSheet.create({
  input: {
    width: 260,
    height: 42,
    borderWidth: 1,
    borderColor: "#D9D9D9",
    backgroundColor: "#FFFFFF",
    marginBottom: 16,
    paddingHorizontal: 12,
    fontFamily: "PlayfairDisplay-Regular",
    },
});