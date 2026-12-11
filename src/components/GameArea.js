
import React, { useRef, useState } from "react";

import {
  View,
  Text,
  StyleSheet,
} from "react-native";

export default function GameArea({
  objects = [],
  playerLane = 1,
  height = 520,
  onMoveLeft,
  onMoveRight,
}) {
  const [roadWidth, setRoadWidth] = useState(0);

  const touchStartX = useRef(0);
  const touchStartY = useRef(0);

  // TOUCH START
  const handleTouchStart = (event) => {
    touchStartX.current = event.nativeEvent.locationX;
    touchStartY.current = event.nativeEvent.locationY;
  };

  // TOUCH END
  const handleTouchEnd = (event) => {
    const endX = event.nativeEvent.locationX;
    const endY = event.nativeEvent.locationY;

    const differenceX = endX - touchStartX.current;
    const differenceY = endY - touchStartY.current;

    const horizontalSwipe = Math.abs(differenceX) > 30;
    const verticalSwipe = Math.abs(differenceY) > 30;

    // Ignore vertical swipes
    if (verticalSwipe) {
      return;
    }

    // Swipe LEFT
    if (horizontalSwipe && differenceX < 0) {
      onMoveLeft?.();
      return;
    }

    // Swipe RIGHT
    if (horizontalSwipe && differenceX > 0) {
      onMoveRight?.();
      return;
    }

    // TAP LEFT OR RIGHT
    if (endX < roadWidth / 2) {
      onMoveLeft?.();
    } else {
      onMoveRight?.();
    }
  };

  return (
    <View
      style={[styles.road, { height }]}
      onLayout={(event) => {
        setRoadWidth(event.nativeEvent.layout.width);
      }}
      onStartShouldSetResponder={() => true}
      onMoveShouldSetResponder={() => true}
      onResponderGrant={handleTouchStart}
      onResponderRelease={handleTouchEnd}
    >
      {/* ROAD BACKGROUND */}
      <View style={styles.roadBackground} />

      {/* LANE DIVIDERS */}
      <View style={[styles.laneLine, { left: "33.33%" }]} />
      <View style={[styles.laneLine, { left: "66.66%" }]} />

      {/* ROAD BORDERS */}
      <View style={styles.roadSideLeft} />
      <View style={styles.roadSideRight} />

      {/* OBSTACLES AND COINS */}
      {objects.map((item) => (
        <View
          key={item.id}
          pointerEvents="none"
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

      {/* PLAYER */}
      <View
        pointerEvents="none"
        style={[
          styles.player,
          {
            left: `${playerLane * 33.333}%`,
            width: "33.333%",
          },
        ]}
      >
        <Text style={styles.playerEmoji}>🏃</Text>
      </View>

      {/* GROUND */}
      <View style={styles.groundLine} />
    </View>
  );
}

const styles = StyleSheet.create({
  road: {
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
    textAlign: "center",
  },

  groundLine: {
    position: "absolute",
    bottom: 0,
    height: 3,
    width: "100%",
    backgroundColor: "#FACC15",
  },
});
