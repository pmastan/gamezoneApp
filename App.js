
import React, { useState, useEffect, useRef } from "react";

import {
  View,
  Text,
  StyleSheet,
  StatusBar,
  SafeAreaView,
  BackHandler,
} from "react-native";

import { LinearGradient } from "expo-linear-gradient";

import AsyncStorage from "@react-native-async-storage/async-storage";

import GameMenu from "./src/components/GameMenu";
import GameArea from "./src/components/GameArea";
import GameHeader from "./src/components/GameHeader";
import GameControls from "./src/components/GameControls";
import GameOver from "./src/components/GameOver";

const TICK_INTERVAL = 50;
const DEFAULT_GAME_HEIGHT = 520;

const HIGH_SCORE_KEY = "GAMEZONE_HIGH_SCORE";
const COINS_KEY = "GAMEZONE_TOTAL_COINS";

// Difficulty configurations
const DIFFICULTY_SETTINGS = {
  easy: {
    baseSpeed: 3,
    maxSpeed: 8,
    spawnInterval: 23,
    minimumSpawnInterval: 13,
  },

  medium: {
    baseSpeed: 5,
    maxSpeed: 13,
    spawnInterval: 18,
    minimumSpawnInterval: 9,
  },

  hard: {
    baseSpeed: 7,
    maxSpeed: 17,
    spawnInterval: 14,
    minimumSpawnInterval: 7,
  },
};

export default function App() {

  // Screen state
  const [screen, setScreen] = useState("menu");

  // Score state
  const [score, setScore] = useState(0);
  const [highScore, setHighScore] = useState(0);

  // Total wallet coins
  const [coins, setCoins] = useState(0);

  // Current game coins only
  const [runCoins, setRunCoins] = useState(0);

  // Difficulty
  const [difficulty, setDifficulty] = useState("medium");

  // Player and objects
  const [playerLane, setPlayerLane] = useState(1);
  const [objects, setObjects] = useState([]);

  // Road height
  const [roadHeight, setRoadHeight] = useState(0);

  // Game engine references
  const objectsRef = useRef([]);
  const laneRef = useRef(1);
  const scoreRef = useRef(0);
  const coinsRef = useRef(0);
  const speedRef = useRef(5);
  const tickRef = useRef(0);
  const objectIdRef = useRef(0);
  const gameOverRef = useRef(false);

  const roadHeightRef = useRef(DEFAULT_GAME_HEIGHT);

  // Measure road height
  const handleRoadLayout = (event) => {

    const measuredHeight = event.nativeEvent.layout.height;

    if (measuredHeight > 0) {
      roadHeightRef.current = measuredHeight;
      setRoadHeight(measuredHeight);
    }
  };

  // Load saved data
  useEffect(() => {

    const loadSavedData = async () => {

      try {

        const savedHighScore =
          await AsyncStorage.getItem(HIGH_SCORE_KEY);

        const savedCoins =
          await AsyncStorage.getItem(COINS_KEY);

        if (savedHighScore !== null) {

          const bestScore = Number(savedHighScore);

          if (Number.isFinite(bestScore)) {
            setHighScore(bestScore);
          }
        }

        if (savedCoins !== null) {

          const totalCoins = Number(savedCoins);

          if (Number.isFinite(totalCoins) && totalCoins >= 0) {
            setCoins(totalCoins);
            coinsRef.current = totalCoins;
          }
        }

      } catch (error) {
        console.log("Loading saved data error:", error);
      }
    };

    loadSavedData();

  }, []);

  // Move player left
  const moveLeft = () => {

    if (screen !== "game") return;

    const nextLane = Math.max(0, laneRef.current - 1);

    laneRef.current = nextLane;
    setPlayerLane(nextLane);
  };

  // Move player right
  const moveRight = () => {

    if (screen !== "game") return;

    const nextLane = Math.min(2, laneRef.current + 1);

    laneRef.current = nextLane;
    setPlayerLane(nextLane);
  };

  // Finish game
  const finishGame = async () => {

    if (gameOverRef.current) return;

    gameOverRef.current = true;

    setScreen("gameover");

    const finalScore = scoreRef.current;

    if (finalScore > highScore) {

      setHighScore(finalScore);

      try {

        await AsyncStorage.setItem(
          HIGH_SCORE_KEY,
          String(finalScore)
        );

      } catch (error) {
        console.log("Saving high score error:", error);
      }
    }
  };

  // Start or restart game
  const startGame = (selectedDifficulty = "medium") => {

    const validDifficulty =
      DIFFICULTY_SETTINGS[selectedDifficulty]
        ? selectedDifficulty
        : "medium";

    const settings = DIFFICULTY_SETTINGS[validDifficulty];

    // Reset game engine
    laneRef.current = 1;
    scoreRef.current = 0;
    speedRef.current = settings.baseSpeed;
    tickRef.current = 0;
    objectIdRef.current = 0;
    gameOverRef.current = false;

    objectsRef.current = [];

    // Set difficulty
    setDifficulty(validDifficulty);

    // Reset current game
    setPlayerLane(1);
    setScore(0);
    setObjects([]);
    setRunCoins(0);

    // Keep total wallet coins unchanged
    setScreen("game");
  };

  // Game engine
  useEffect(() => {

    if (screen !== "game") return;

    const settings = DIFFICULTY_SETTINGS[difficulty];

    const timer = setInterval(() => {

      if (gameOverRef.current) return;

      tickRef.current += 1;

      const tick = tickRef.current;

      const currentHeight =
        roadHeightRef.current || DEFAULT_GAME_HEIGHT;

      // Move existing objects
      let nextObjects = objectsRef.current.map((item) => ({
        ...item,
        y: item.y + speedRef.current,
      }));

      // Difficulty-based spawning
      const spawnInterval = Math.max(
        settings.minimumSpawnInterval,
        settings.spawnInterval -
          Math.floor(scoreRef.current / 10)
      );

      if (tick % spawnInterval === 0) {

        const lane = Math.floor(Math.random() * 3);

        const type = Math.random() < 0.35
          ? "coin"
          : "obstacle";

        nextObjects.push({
          id: ++objectIdRef.current,
          lane,
          y: -45,
          type,
        });
      }

      // Collision detection
      const playerZoneTop = currentHeight - 110;
      const playerZoneBottom = currentHeight - 45;

      let collectedCoins = 0;
      let collision = false;

      nextObjects = nextObjects.filter((item) => {

        if (
          item.lane === laneRef.current &&
          item.y >= playerZoneTop &&
          item.y <= playerZoneBottom
        ) {

          if (item.type === "obstacle") {
            collision = true;
          }

          if (item.type === "coin") {
            collectedCoins += 1;
            return false;
          }
        }

        return item.y < currentHeight + 50;
      });

      // Game over on collision
      if (collision) {
        finishGame();
        return;
      }

      // Update objects
      objectsRef.current = nextObjects;
      setObjects(nextObjects);

      // Normal score
      if (tick % 10 === 0) {

        scoreRef.current += 1;

        setScore(scoreRef.current);
      }

      // Collect coins
      if (collectedCoins > 0) {

        // Add 10 points per coin
        scoreRef.current += collectedCoins * 10;

        setScore(scoreRef.current);

        // Update current game coins
        setRunCoins((previousCoins) => {
          return previousCoins + collectedCoins;
        });

        // Update total wallet coins
        const updatedCoins =
          coinsRef.current + collectedCoins;

        coinsRef.current = updatedCoins;

        setCoins(updatedCoins);

        // Save total wallet coins
        AsyncStorage.setItem(
          COINS_KEY,
          String(updatedCoins)
        ).catch((error) => {
          console.log("Saving coins error:", error);
        });
      }

      // Increase speed gradually
      speedRef.current = Math.min(
        settings.maxSpeed,
        settings.baseSpeed +
          Math.floor(scoreRef.current / 10) * 0.5
      );

    }, TICK_INTERVAL);

    return () => clearInterval(timer);

  }, [screen, difficulty]);

  // Android back button
  useEffect(() => {

    const subscription = BackHandler.addEventListener(
      "hardwareBackPress",
      () => {

        if (screen === "game" || screen === "gameover") {

          setScreen("menu");

          return true;
        }

        return false;
      }
    );

    return () => subscription.remove();

  }, [screen]);

  // Main UI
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

        <StatusBar
          backgroundColor="#3B0000"
          barStyle="light-content"
        />

        {/* HOME MENU */}
        {screen === "menu" && (

          <GameMenu
            onStart={startGame}
            highScore={highScore}
            coins={coins}
          />

        )}

        {/* GAME SCREEN */}
        {screen === "game" && (

          <View style={styles.gameContainer}>

            {/* HEADER */}
            <View style={styles.headerContainer}>

              <GameHeader
                score={score}
                highScore={highScore}
                coinsCollected={runCoins}
              />

              {/* CURRENT DIFFICULTY */}
              <Text style={styles.difficultyLabel}>
                {difficulty.toUpperCase()} MODE
              </Text>

            </View>

            {/* ROAD */}
            <View
              style={styles.roadContainer}
              onLayout={handleRoadLayout}
            >

              <GameArea
                objects={objects}
                playerLane={playerLane}
                height={roadHeight || DEFAULT_GAME_HEIGHT}
              />

            </View>

            {/* CONTROLS */}
            <GameControls
              onLeft={moveLeft}
              onRight={moveRight}
            />

            {/* TIP */}
            <Text style={styles.tip}>
              TIP: Avoid obstacles and collect coins!
            </Text>

          </View>

        )}

        {/* GAME OVER */}
        {screen === "gameover" && (

          <GameOver
            score={score}
            highScore={highScore}
            onRestart={() => startGame(difficulty)}
            onHome={() => setScreen("menu")}
          />

        )}

      </SafeAreaView>

    </LinearGradient>

  );
}

// Styles
const styles = StyleSheet.create({

  // Main gradient background
  gradient: {
    flex: 1,
  },

  container: {
    flex: 1,
    paddingBottom: 40,
    backgroundColor: "transparent",
  },

  // Game screen background
  gameContainer: {
    flex: 1,
    backgroundColor: "transparent",
  },

  headerContainer: {
    paddingTop: 60,
    paddingHorizontal: 12,
    paddingBottom: 12,
  },

  difficultyLabel: {
    color: "#FFD700",
    fontSize: 11,
    fontWeight: "bold",
    textAlign: "center",
    marginTop: 8,
    letterSpacing: 2,
  },

  roadContainer: {
    flex: 1,
    width: "100%",
    overflow: "hidden",
  },

  tip: {
    color: "#FFE4E1",
    textAlign: "center",
    paddingTop: 8,
    paddingBottom: 10,
    fontSize: 11,
  },

});
