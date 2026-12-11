
import React from "react";

import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
} from "react-native";

export default function GameControls({
  onLeft,
  onRight,
  disabled,
}) {
  return (
    <View style={styles.container}>

      <TouchableOpacity
        style={styles.button}
        onPress={onLeft}
        disabled={disabled}
        activeOpacity={0.7}
      >
        <Text style={styles.arrow}>⬅️</Text>
        <Text style={styles.text}>LEFT</Text>
      </TouchableOpacity>

      <Text style={styles.instruction}>
        MOVE TO AVOID OBSTACLES
      </Text>

      <TouchableOpacity
        style={styles.button}
        onPress={onRight}
        disabled={disabled}
        activeOpacity={0.7}
      >
        <Text style={styles.arrow}>➡️</Text>
        <Text style={styles.text}>RIGHT</Text>
      </TouchableOpacity>

    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-around",
    paddingVertical: 16,
    backgroundColor: "#111827",
  },

  button: {
    width: 75,
    height: 65,
    borderRadius: 15,
    backgroundColor: "#FACC15",
    justifyContent: "center",
    alignItems: "center",
  },

  arrow: {
    fontSize: 24,
  },

  text: {
    color: "#111827",
    fontWeight: "900",
    fontSize: 11,
  },

  instruction: {
    color: "#FFFFFF",
    fontSize: 9,
    fontWeight: "bold",
    textAlign: "center",
    maxWidth: 105,
  },
});