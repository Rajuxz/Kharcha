import Feather from "@expo/vector-icons/Feather";
import { useRef, useState } from "react";
import { Dimensions, Platform, Pressable, Text, View } from "react-native";
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withDelay,
  withTiming,
} from "react-native-reanimated";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { captureScreen, releaseCapture } from "react-native-view-shot";
import { scheduleOnRN } from "react-native-worklets";
import { Uniwind, useUniwind, withUniwind } from "uniwind";

const Icon = withUniwind(Feather);

export function TopBar() {
  const { top } = useSafeAreaInsets();
  const { width, height } = Dimensions.get("screen");
  const { theme } = useUniwind();
  const nextTheme = theme === "dark" ? "light" : "dark";

  // Crossfade: cover the app with a snapshot of the old theme, switch, fade it out
  const [snapshot, setSnapshot] = useState<{
    uri: string;
    next: "light" | "dark";
  } | null>(null);
  const busy = useRef(false);
  const opacity = useSharedValue(0);
  const snapshotStyle = useAnimatedStyle(() => ({ opacity: opacity.get() }));

  function finish(uri?: string) {
    setSnapshot(null);
    busy.current = false;
    if (uri) releaseCapture(uri);
  }

  async function toggleTheme() {
    if (busy.current) return;
    if (Platform.OS === "web") return Uniwind.setTheme(nextTheme);
    busy.current = true;
    try {
      const uri = await captureScreen({ format: "jpg", quality: 0.95 });
      opacity.set(1);
      setSnapshot({ uri, next: nextTheme });
    } catch {
      Uniwind.setTheme(nextTheme);
      finish();
    }
  }

  function onSnapshotLoad(uri: string, next: "light" | "dark") {
    // wait a frame so the snapshot is on screen before the theme changes
    requestAnimationFrame(() => {
      Uniwind.setTheme(next);
      opacity.set(
        withDelay(
          80,
          withTiming(0, { duration: 300 }, (finished) => {
            if (finished) scheduleOnRN(finish, uri);
          }),
        ),
      );
    });
  }

  return (
    <View
      className="z-10 border-b border-neutral-200 bg-white dark:border-neutral-800 dark:bg-black"
      style={{ paddingTop: top }}
    >
      <View className="h-14 flex-row items-center px-4">
        <Text
          numberOfLines={1}
          className="flex-1 text-base font-semibold text-black dark:text-white"
        >
          Welcome Rajan !
        </Text>
        <Pressable
          accessibilityRole="button"
          accessibilityLabel="Notifications"
          className="size-11 items-center justify-center"
        >
          <Icon name="bell" size={18} className="text-black dark:text-white" />
        </Pressable>
        <Pressable
          accessibilityRole="button"
          accessibilityLabel={`Switch to ${nextTheme} mode`}
          onPress={toggleTheme}
          className="size-11 items-center justify-center"
        >
          <Icon
            name={theme === "dark" ? "sun" : "moon"}
            size={18}
            className="text-black dark:text-white"
          />
        </Pressable>
      </View>
      {snapshot && (
        <Animated.Image
          source={{ uri: snapshot.uri }}
          fadeDuration={0}
          onLoad={() => onSnapshotLoad(snapshot.uri, snapshot.next)}
          onError={() => {
            Uniwind.setTheme(snapshot.next);
            finish(snapshot.uri);
          }}
          style={[
            {
              position: "absolute",
              top: 0,
              left: 0,
              width,
              height,
              pointerEvents: "none",
            },
            snapshotStyle,
          ]}
        />
      )}
    </View>
  );
}
