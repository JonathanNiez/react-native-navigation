import { Button, Text } from "react-native";
import { useNavigation } from "@react-navigation/native";
import { SafeAreaView } from "react-native-safe-area-context";
import styles from "../styles/styles";

export default function SettingsScreen() {
  const navigation = useNavigation();

  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.title}>Settings Screen</Text>
      <Button
        title="Go back to Profile"
        onPress={() => navigation.goBack()}
      />
    </SafeAreaView>
  );
}
