
import React from "react";

import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
} from "react-native";

import { LinearGradient } from "expo-linear-gradient";

export default function GameOver({
  score = 0,
  highScore = 0,
  onRestart,
  onHome,
}) {
  return (
    <LinearGradient
      colors={[
        "#3B0000",
        "#800000",
        "#B22222",
        "#4A0000",
      ]}
      locations={[0, 0.35, 0.7, 1]}
      start={{ x: 0, y: 0 }}
      end={{ x: 0, y: 1 }}
      style={styles.gradient}
    >
      <View style={styles.container}>

        {/* GAME OVER ICON */}
        <Text style={styles.icon}>💥</Text>

        {/* TITLE */}
        <Text style={styles.title}>
          GAME OVER
        </Text>

        <Text style={styles.subtitle}>
          Better luck next time!
        </Text>

        {/* SCORE CARD */}
        <View style={styles.scoreCard}>

          <Text style={styles.label}>
            YOUR SCORE
          </Text>

          <Text style={styles.score}>
            {score}
          </Text>

          <View style={styles.divider} />

          <Text style={styles.label}>
            BEST SCORE
          </Text>

          <Text style={styles.best}>
            🏆 {highScore}
          </Text>

        </View>

        {/* RESTART BUTTON */}
        <TouchableOpacity
          style={styles.restart}
          onPress={onRestart}
          activeOpacity={0.8}
        >
          <Text style={styles.restartText}>
            🔄 PLAY AGAIN
          </Text>
        </TouchableOpacity>

        {/* HOME BUTTON */}
        <TouchableOpacity
          style={styles.home}
          onPress={onHome}
          activeOpacity={0.8}
        >
          <Text style={styles.homeText}>
            🏠 HOME
          </Text>
        </TouchableOpacity>

        {/* FOOTER */}
        <Text style={styles.footer}>
          RUN • COLLECT • SURVIVE
        </Text>

      </View>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({

  gradient: {
    flex: 1,
  },

  container: {
    flex: 1,
    backgroundColor: "transparent",
    justifyContent: "center",
    alignItems: "center",
    padding: 25,
  },

  icon: {
    fontSize: 75,
    marginBottom: 5,
  },

  title: {
    fontSize: 34,
    fontWeight: "900",
    color: "#FACC15",
    marginTop: 10,
    letterSpacing: 2,
  },

  subtitle: {
    color: "#FFE4E1",
    fontSize: 15,
    marginTop: 8,
    marginBottom: 30,
  },

  scoreCard: {
    width: "100%",
    backgroundColor: "#4A1717",
    borderRadius: 20,
    padding: 25,
    alignItems: "center",
    borderWidth: 1,
    borderColor: "#B96B6B",
    elevation: 5,
  },

  label: {
    color: "#FECACA",
    fontSize: 13,
    fontWeight: "bold",
    letterSpacing: 1,
  },

  score: {
    color: "#FACC15",
    fontSize: 50,
    fontWeight: "900",
    marginVertical: 10,
  },

  divider: {
    width: "100%",
    height: 1,
    backgroundColor: "#B96B6B",
    marginVertical: 15,
  },

  best: {
    color: "#FFFFFF",
    fontSize: 27,
    fontWeight: "bold",
    marginTop: 10,
  },

  restart: {
    backgroundColor: "#FACC15",
    padding: 17,
    width: "100%",
    borderRadius: 30,
    alignItems: "center",
    marginTop: 30,
    elevation: 6,
  },

  restartText: {
    color: "#3B0000",
    fontSize: 17,
    fontWeight: "900",
    letterSpacing: 1,
  },

  home: {
    backgroundColor: "#4A1717",
    padding: 16,
    width: "100%",
    borderRadius: 30,
    alignItems: "center",
    marginTop: 15,
    borderWidth: 1,
    borderColor: "#FECACA",
  },

  homeText: {
    color: "#FFFFFF",
    fontSize: 16,
    fontWeight: "bold",
  },

  footer: {
    color: "#FFE4E1",
    fontSize: 10,
    marginTop: 25,
    letterSpacing: 2,
  },

});
