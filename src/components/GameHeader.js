
import React from "react";

import {
  View,
  Text,
  StyleSheet,
} from "react-native";

export default function GameHeader({
  score = 0,
  highScore = 0,
  coinsCollected = 0,
}) {
  return (
    <View style={styles.container}>

      {/* SCORE CARD */}
      <View style={styles.card}>
        <Text style={styles.icon}>⭐</Text>
        <Text style={styles.label}>SCORE</Text>
        <Text
          style={styles.value}
          numberOfLines={1}
          adjustsFontSizeToFit
        >
          {score}
        </Text>
      </View>

      {/* BEST SCORE CARD */}
      <View style={styles.card}>
        <Text style={styles.icon}>🏆</Text>
        <Text style={styles.label}>BEST</Text>
        <Text
          style={styles.value}
          numberOfLines={1}
          adjustsFontSizeToFit
        >
          {highScore}
        </Text>
      </View>

      {/* COINS CARD */}
      <View style={styles.coinCard}>
        <Text style={styles.icon}>🪙</Text>
        <Text style={styles.label}>COINS</Text>
        <Text
          style={styles.coinValue}
          numberOfLines={1}
          adjustsFontSizeToFit
        >
          {coinsCollected}
        </Text>
      </View>

    </View>
  );
}

const styles = StyleSheet.create({

  container: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: 10,
    paddingVertical: 4,
    gap: 7,
    width: "100%",
  },

  card: {
    flex: 1,
    minWidth: 0,
    backgroundColor: "#4A1717",
    borderRadius: 9,
    paddingVertical: 5,
    paddingHorizontal: 3,
    alignItems: "center",
    justifyContent: "center",
    borderWidth: 1,
    borderColor: "#B96B6B",
  },

  coinCard: {
    flex: 1,
    minWidth: 0,
    backgroundColor: "#4A1717",
    borderRadius: 9,
    paddingVertical: 5,
    paddingHorizontal: 3,
    alignItems: "center",
    justifyContent: "center",
    borderWidth: 1,
    borderColor: "#FACC15",
  },

  icon: {
    fontSize: 15,
    marginBottom: 1,
  },

  label: {
    color: "#FECACA",
    fontSize: 8,
    fontWeight: "bold",
    letterSpacing: 0.5,
  },

  value: {
    color: "#FFFFFF",
    fontSize: 15,
    fontWeight: "bold",
    marginTop: 2,
  },

  coinValue: {
    color: "#FACC15",
    fontSize: 15,
    fontWeight: "bold",
    marginTop: 2,
  },

});
