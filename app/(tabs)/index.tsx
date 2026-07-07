import * as Location from "expo-location";
import React from "react";
import {
    Alert,
    Linking,
    StyleSheet,
    Text,
    TouchableOpacity,
    View,
} from "react-native";

export default function HomeScreen() {
  const findCafes = async () => {
    const { status } = await Location.requestForegroundPermissionsAsync();

    if (status !== "granted") {
      Alert.alert(
        "Permission Needed",
        "Please allow location access to find nearby cafés."
      );
      return;
    }

    const location = await Location.getCurrentPositionAsync({});

    const url = `https://www.google.com/maps/search/coffee/@${location.coords.latitude},${location.coords.longitude},15z`;

    Linking.openURL(url);
  };

  const searchCafes = () => {
    Linking.openURL("https://www.google.com/maps/search/coffee");
  };

  return (
    <View style={styles.container}>
      <Text style={styles.logo}>☕</Text>

      <Text style={styles.title}>Coffee Compass</Text>

      <Text style={styles.subtitle}>
        Find your perfect coffee nearby
      </Text>

      <TouchableOpacity
        style={styles.button}
        onPress={findCafes}
      >
        <Text style={styles.buttonText}>
          📍 Find Cafés Near Me
        </Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={styles.button}
        onPress={searchCafes}
      >
        <Text style={styles.buttonText}>
          🔍 Search Cafés
        </Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "F8F4EE",
    justifyContent: "center",
    alignItems: "center",
    padding: 20,
  },

  logo: {
    fontSize: 70,
    marginBottom: 20,
  },

  title: {
    fontSize: 34,
    fontWeight: "bold",
    color: "4B2E2B",
  },

  subtitle: {
    fontSize: 18,
    color: "6B6B6B",
    marginTop: 10,
    marginBottom: 40,
    textAlign: "center",
  },

  button: {
    backgroundColor: "6F4E37",
    paddingVertical: 15,
    paddingHorizontal: 30,
    borderRadius: 12,
    width: "90%",
    marginBottom: 15,
  },

  buttonText: {
    color: "white",
    textAlign: "center",
    fontSize: 18,
    fontWeight: "600",
  },
});