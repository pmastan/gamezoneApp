
import React, { useState } from "react";

import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  SafeAreaView,
} from "react-native";

import { LinearGradient } from "expo-linear-gradient";

export default function GameMenu({
  onStart,
  highScore = 0,
  coins = 0,
}) {
  const [selectedDifficulty, setSelectedDifficulty] =
    useState("medium");

  const difficulties = [
    {
      id: "easy",
      title: "EASY",
      icon: "🟢",
      description: "Slow speed",
    },
    {
      id: "medium",
      title: "MEDIUM",
      icon: "🟡",
      description: "Normal speed",
    },
    {
      id: "hard",
      title: "HARD",
      icon: "🔴",
      description: "High speed",
    },
  ];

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
      <SafeAreaView style={styles.container}>

        {/* TOP BAR */}
        <View style={styles.topBar}>
          <TouchableOpacity
            style={styles.profileButton}
            activeOpacity={0.8}
          >
            <Text style={styles.profileIcon}>👤</Text>
          </TouchableOpacity>

          <View style={styles.coinContainer}>
            <Text style={styles.coinIcon}>🪙</Text>
            <Text style={styles.coinText}>
              {coins}
            </Text>
          </View>
        </View>

        {/* LOGO */}
        <View style={styles.logoContainer}>
          <Text style={styles.icon}>🏃</Text>

          <Text style={styles.title}>
            GAMEZONE
          </Text>

          <Text style={styles.subtitle}>
            PLAY • RUN • WIN
          </Text>
        </View>

        {/* GAME CARD */}
        <View style={styles.card}>
          <Text style={styles.heading}>
            READY TO RUN?
          </Text>

          <Text style={styles.description}>
            Avoid obstacles, collect coins
            and beat your highest score!
          </Text>

          <View style={styles.instructionRow}>
            <Text style={styles.instructions}>
              ⬅️ Move Left
            </Text>

            <Text style={styles.instructions}>
              ➡️ Move Right
            </Text>
          </View>

          <View style={styles.instructionRow}>
            <Text style={styles.instructions}>
              🚧 Avoid Obstacles
            </Text>

            <Text style={styles.instructions}>
              🪙 Collect Coins
            </Text>
          </View>
        </View>

        {/* DIFFICULTY SELECTION */}
        <View style={styles.difficultySection}>
          <Text style={styles.difficultyHeading}>
            SELECT DIFFICULTY
          </Text>

          <View style={styles.difficultyRow}>
            {difficulties.map((item) => {
              const isSelected =
                selectedDifficulty === item.id;

              return (
                <TouchableOpacity
                  key={item.id}
                  style={[
                    styles.difficultyButton,
                    isSelected && styles.selectedDifficulty,
                  ]}
                  onPress={() =>
                    setSelectedDifficulty(item.id)
                  }
                  activeOpacity={0.8}
                >
                  <Text style={styles.difficultyIcon}>
                    {item.icon}
                  </Text>

                  <Text
                    style={[
                      styles.difficultyTitle,
                      isSelected && styles.selectedText,
                    ]}
                  >
                    {item.title}
                  </Text>

                  <Text style={styles.difficultyDescription}>
                    {item.description}
                  </Text>

                  {isSelected && (
                    <Text style={styles.selectedLabel}>
                      ✓ SELECTED
                    </Text>
                  )}
                </TouchableOpacity>
              );
            })}
          </View>
        </View>

        {/* BEST SCORE */}
        <View style={styles.scoreCard}>
          <Text style={styles.trophy}>🏆</Text>

          <View>
            <Text style={styles.scoreLabel}>
              BEST SCORE
            </Text>

            <Text style={styles.highScore}>
              {highScore}
            </Text>
          </View>
        </View>

        {/* PROFESSIONAL START BUTTON */}
        <TouchableOpacity
          style={styles.startButton}
          onPress={() => onStart(selectedDifficulty)}
          activeOpacity={0.75}
        >
          <View style={styles.startButtonContent}>

            <View style={styles.playCircle}>
              <Text style={styles.playIcon}>
                ▶
              </Text>
            </View>

            <View style={styles.startTextContainer}>
              <Text style={styles.startText}>
                LET'S RUN!
              </Text>

              <Text style={styles.startSubText}>
                TAP TO START YOUR RUN
              </Text>
            </View>

            <Text style={styles.arrowIcon}>
              ➜
            </Text>

          </View>
        </TouchableOpacity>

        {/* FOOTER */}
        <Text style={styles.footer}>
          RUN • COLLECT • SURVIVE
        </Text>

      </SafeAreaView>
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
    paddingHorizontal: 22,
    paddingTop: 10,
    alignItems: "center",
    paddingTop:40,
  },

  /* TOP BAR */
  topBar: {
    width: "100%",
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 15,
  },

  profileButton: {
    width: 45,
    height: 45,
    borderRadius: 24,
    backgroundColor: "#4A1717",
    borderWidth: 1,
    borderColor: "#FCA5A5",
    alignItems: "center",
    justifyContent: "center",
  },

  profileIcon: {
    fontSize: 24,
  },

  coinContainer: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#4A1717",
    borderRadius: 25,
    paddingVertical: 9,
    paddingHorizontal: 16,
    borderWidth: 1,
    borderColor: "#FACC15",
  },

  coinIcon: {
    fontSize: 21,
    marginRight: 8,
  },

  coinText: {
    color: "#FFFFFF",
    fontSize: 17,
    fontWeight: "bold",
  },

  /* LOGO */
  logoContainer: {
    alignItems: "center",
    marginBottom: 18,
  },

  icon: {
    fontSize: 65,
    marginBottom: 5,
  },

  title: {
    color: "#FACC15",
    fontSize: 35,
    fontWeight: "900",
    letterSpacing: 3,
  },

  subtitle: {
    color: "#FFFFFF",
    fontSize: 12,
    letterSpacing: 4,
    marginTop: 5,
  },

  /* GAME CARD */
  card: {
    width: "100%",
    backgroundColor: "#4A1717",
    borderRadius: 20,
    padding: 17,
    alignItems: "center",
    borderWidth: 1,
    borderColor: "#B96B6B",
  },

  heading: {
    color: "#FACC15",
    fontSize: 20,
    fontWeight: "bold",
    marginBottom: 8,
  },

  description: {
    color: "#FFFFFF",
    textAlign: "center",
    fontSize: 13,
    lineHeight: 20,
    marginBottom: 12,
  },

  instructionRow: {
    flexDirection: "row",
    justifyContent: "space-around",
    width: "100%",
    marginVertical: 6,
  },

  instructions: {
    color: "#FFE4E1",
    fontSize: 12,
  },

  /* DIFFICULTY */
  difficultySection: {
    width: "100%",
    marginTop: 18,
  },

  difficultyHeading: {
    color: "#FFFFFF",
    fontSize: 14,
    fontWeight: "bold",
    letterSpacing: 1,
    textAlign: "center",
    marginBottom: 12,
  },

  difficultyRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    gap: 8,
  },

  difficultyButton: {
    flex: 1,
    backgroundColor: "#4A1717",
    borderRadius: 14,
    borderWidth: 1,
    borderColor: "#B96B6B",
    paddingVertical: 12,
    paddingHorizontal: 3,
    alignItems: "center",
  },

  selectedDifficulty: {
    backgroundColor: "#702323",
    borderColor: "#FACC15",
    borderWidth: 2,
  },

  difficultyIcon: {
    fontSize: 21,
    marginBottom: 5,
  },

  difficultyTitle: {
    color: "#FFFFFF",
    fontSize: 12,
    fontWeight: "900",
  },

  selectedText: {
    color: "#FACC15",
  },

  difficultyDescription: {
    color: "#FECACA",
    fontSize: 9,
    marginTop: 5,
    textAlign: "center",
  },

  selectedLabel: {
    color: "#FACC15",
    fontSize: 8,
    fontWeight: "bold",
    marginTop: 6,
  },

  /* BEST SCORE */
  scoreCard: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#4A1717",
    borderRadius: 15,
    paddingVertical: 10,
    paddingHorizontal: 25,
    marginTop: 17,
    width: "100%",
    justifyContent: "center",
    borderWidth: 1,
    borderColor: "#B96B6B",
  },

  trophy: {
    fontSize: 30,
    marginRight: 15,
  },

  scoreLabel: {
    color: "#FECACA",
    fontSize: 11,
    letterSpacing: 2,
  },

  highScore: {
    color: "#FACC15",
    fontSize: 22,
    fontWeight: "900",
  },

  /* PROFESSIONAL START BUTTON */
  startButton: {
    width: "100%",
    backgroundColor: "#FFD700",
    paddingVertical: 13,
    paddingHorizontal: 18,
    borderRadius: 18,
    marginTop: 22,
    elevation: 8,
    shadowColor: "#000000",
    shadowOffset: {
      width: 0,
      height: 5,
    },
    shadowOpacity: 0.35,
    shadowRadius: 6,
    borderWidth: 1,
    borderColor: "#FFF1A8",
  },

  startButtonContent: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },

  playCircle: {
    width: 42,
    height: 42,
    borderRadius: 21,
    backgroundColor: "#800000",
    justifyContent: "center",
    alignItems: "center",
  },

  playIcon: {
    color: "#FFFFFF",
    fontSize: 17,
    marginLeft: 3,
  },

  startTextContainer: {
    flex: 1,
    alignItems: "center",
  },

  startText: {
    color: "#4A0000",
    fontSize: 20,
    fontWeight: "900",
    letterSpacing: 1.5,
  },

  startSubText: {
    color: "#702323",
    fontSize: 9,
    fontWeight: "bold",
    letterSpacing: 1.5,
    marginTop: 4,
  },

  arrowIcon: {
    color: "#800000",
    fontSize: 25,
    fontWeight: "bold",
  },

  /* FOOTER */
  footer: {
    color: "#FFE4E1",
    fontSize: 10,
    marginTop: 15,
    letterSpacing: 2,
  },

});
