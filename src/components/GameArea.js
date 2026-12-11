
import React from "react";

import {
  View,
  Text,
  StyleSheet,
} from "react-native";

const LANES = 3;

export default function GameArea({
  objects,
  playerLane,
  height = 520,
}) {
  return (
    <View style={[styles.road, { height }]}>

      {/* Road background */}

      <View style={styles.roadBackground} />

      {/* Lane dividers */}

      <View style={[styles.laneLine, { left: "33.33%" }]} />
      <View style={[styles.laneLine, { left: "66.66%" }]} />

      {/* Road decoration */}

      <View style={styles.roadSideLeft} />
      <View style={styles.roadSideRight} />

      {/* Obstacles and coins */}

      {objects.map((item) => (
        <View
          key={item.id}
          style={[
            styles.gameObject,
            {
              top: item.y,
              left: `${item.lane * 33.333}%`,
              width: "33.333%",
            },
          ]}
        >
          <Text style={styles.objectEmoji}>
            {item.type === "coin" ? "🪙" : "🚧"}
          </Text>
        </View>
      ))}

      {/* Player */}

      <View
        style={[
          styles.player,
          {
            left: `${playerLane * 33.333}%`,
            width: "33.333%",
          },
        ]}
      >
        <Text style={styles.playerEmoji}>
          🏃
        </Text>
      </View>

      {/* Ground */}

      <View style={styles.groundLine} />

    </View>
  );
}

const styles = StyleSheet.create({

road: {
  flex: 1,
  width: "100%",
  backgroundColor: "#263238",
  overflow: "hidden",
  position: "relative",
},

  roadBackground: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: "#37474F",
  },

  laneLine: {
    position: "absolute",
    top: 0,
    bottom: 0,
    width: 2,
    borderStyle: "dashed",
    borderWidth: 1,
    borderColor: "#B0BEC5",
    opacity: 0.5,
  },

  roadSideLeft: {
    position: "absolute",
    left: 0,
    width: 7,
    height: "100%",
    backgroundColor: "#FACC15",
  },

  roadSideRight: {
    position: "absolute",
    right: 0,
    width: 7,
    height: "100%",
    backgroundColor: "#FACC15",
  },

  gameObject: {
    position: "absolute",
    alignItems: "center",
  },

  objectEmoji: {
    fontSize: 34,
    textAlign: "center",
  },

  player: {
    position: "absolute",
    bottom: 45,
    alignItems: "center",
    justifyContent: "center",
    height: 55,
  },

  playerEmoji: {
    fontSize: 43,
  },

  groundLine: {
    position: "absolute",
    bottom: 0,
    height: 3,
    width: "100%",
    backgroundColor: "#FACC15",
  },
});