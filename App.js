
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
import GameOver from "./src/components/GameOver";

const TICK_INTERVAL = 50;
const DEFAULT_GAME_HEIGHT = 520;

const HIGH_SCORE_KEY = "GAMEZONE_HIGH_SCORE";
const COINS_KEY = "GAMEZONE_TOTAL_COINS";

// DIFFICULTY SETTINGS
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
  // SCREEN
  const [screen, setScreen] = useState("menu");

  // SCORE
  const [score, setScore] = useState(0);
  const [highScore, setHighScore] = useState(0);

  // WALLET COINS
  const [coins, setCoins] = useState(0);
  const [runCoins, setRunCoins] = useState(0);

  // DIFFICULTY
  const [difficulty, setDifficulty] = useState("medium");

  // PLAYER
  const [playerLane, setPlayerLane] = useState(1);

  // OBJECTS
  const [objects, setObjects] = useState([]);

  // ROAD HEIGHT
  const [roadHeight, setRoadHeight] = useState(0);

  // GAME REFERENCES
  const objectsRef = useRef([]);
  const laneRef = useRef(1);
  const scoreRef = useRef(0);
  const coinsRef = useRef(0);
  const speedRef = useRef(5);
  const tickRef = useRef(0);
  const objectIdRef = useRef(0);
  const gameOverRef = useRef(false);

  const roadHeightRef = useRef(DEFAULT_GAME_HEIGHT);

  // MEASURE ROAD HEIGHT
  const handleRoadLayout = (event) => {
    const measuredHeight = event.nativeEvent.layout.height;

    if (measuredHeight > 0) {
      roadHeightRef.current = measuredHeight;
      setRoadHeight(measuredHeight);
    }
  };

  // LOAD SAVED DATA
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

  // MOVE PLAYER LEFT
  const moveLeft = () => {
    if (screen !== "game" || gameOverRef.current) return;

    const nextLane = Math.max(0, laneRef.current - 1);

    laneRef.current = nextLane;
    setPlayerLane(nextLane);
  };

  // MOVE PLAYER RIGHT
  const moveRight = () => {
    if (screen !== "game" || gameOverRef.current) return;

    const nextLane = Math.min(2, laneRef.current + 1);

    laneRef.current = nextLane;
    setPlayerLane(nextLane);
  };

  // FINISH GAME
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

  // START / RESTART GAME
  const startGame = (selectedDifficulty = "medium") => {
    const validDifficulty =
      DIFFICULTY_SETTINGS[selectedDifficulty]
        ? selectedDifficulty
        : "medium";

    const settings = DIFFICULTY_SETTINGS[validDifficulty];

    // RESET GAME ENGINE
    laneRef.current = 1;
    scoreRef.current = 0;
    speedRef.current = settings.baseSpeed;
    tickRef.current = 0;
    objectIdRef.current = 0;
    gameOverRef.current = false;

    objectsRef.current = [];

    // RESET DIFFICULTY
    setDifficulty(validDifficulty);

    // RESET PLAYER
    setPlayerLane(1);

    // RESET GAME DATA
    setScore(0);
    setObjects([]);
    setRunCoins(0);

    // KEEP TOTAL WALLET COINS
    setScreen("game");
  };

  // GAME ENGINE
  useEffect(() => {
    if (screen !== "game") return;

    const settings = DIFFICULTY_SETTINGS[difficulty];

    const timer = setInterval(() => {
      if (gameOverRef.current) return;

      tickRef.current += 1;

      const tick = tickRef.current;

      const currentHeight =
        roadHeightRef.current || DEFAULT_GAME_HEIGHT;

      // MOVE EXISTING OBJECTS
      let nextObjects = objectsRef.current.map((item) => ({
        ...item,
        y: item.y + speedRef.current,
      }));

      // SPAWN OBJECTS
      const spawnInterval = Math.max(
        settings.minimumSpawnInterval,
        settings.spawnInterval -
          Math.floor(scoreRef.current / 10)
      );

      if (tick % spawnInterval === 0) {
        const lane = Math.floor(Math.random() * 3);

        const type =
          Math.random() < 0.35 ? "coin" : "obstacle";

        nextObjects.push({
          id: ++objectIdRef.current,
          lane,
          y: -45,
          type,
        });
      }

      // COLLISION AREA
      const playerZoneTop = currentHeight - 110;
      const playerZoneBottom = currentHeight - 45;

      let collectedCoins = 0;
      let collision = false;

      // COLLISION DETECTION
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

      // GAME OVER
      if (collision) {
        finishGame();
        return;
      }

      // UPDATE OBJECTS
      objectsRef.current = nextObjects;
      setObjects(nextObjects);

      // NORMAL SCORE
      if (tick % 10 === 0) {
        scoreRef.current += 1;
        setScore(scoreRef.current);
      }

      // COLLECT COINS
      if (collectedCoins > 0) {
        scoreRef.current += collectedCoins * 10;
        setScore(scoreRef.current);

        setRunCoins((previousCoins) => {
          return previousCoins + collectedCoins;
        });

        // UPDATE TOTAL WALLET COINS
        const updatedCoins =
          coinsRef.current + collectedCoins;

        coinsRef.current = updatedCoins;

        setCoins(updatedCoins);

        AsyncStorage.setItem(
          COINS_KEY,
          String(updatedCoins)
        ).catch((error) => {
          console.log("Saving coins error:", error);
        });
      }

      // INCREASE SPEED GRADUALLY
      speedRef.current = Math.min(
        settings.maxSpeed,
        settings.baseSpeed +
          Math.floor(scoreRef.current / 10) * 0.5
      );

    }, TICK_INTERVAL);

    return () => clearInterval(timer);

  }, [screen, difficulty]);

  // ANDROID BACK BUTTON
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

  // MAIN UI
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
                onMoveLeft={moveLeft}
                onMoveRight={moveRight}
              />
            </View>

            {/* TIP */}
            <Text style={styles.tip}>
              SWIPE LEFT / RIGHT OR TAP TO CHANGE LANES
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

// STYLES
const styles = StyleSheet.create({
  gradient: {
    flex: 1,
  },

  container: {
    flex: 1,
    paddingBottom: 40,
    backgroundColor: "transparent",
  },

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
    paddingHorizontal: 8,
    fontSize: 10,
  },
});
