
import ScreenWrapper from "@/components/ScreenWrapper";
import { StyleSheet, Text, View } from "react-native";

export default function Dashboard() {
  return (
    <ScreenWrapper>
      <View style={styles.center}>
        <Text style={styles.text}>Dashboard</Text>
      </View>
    </ScreenWrapper>
  );
}

const styles = StyleSheet.create({
  center: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  text: {
    fontSize: 24,
    fontWeight: "bold",
  },
});
