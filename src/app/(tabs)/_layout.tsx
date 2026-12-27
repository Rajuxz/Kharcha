import Feather from "@expo/vector-icons/Feather";
import { Link } from "expo-router";
import {
  TabList,
  Tabs,
  TabSlot,
  TabTrigger,
  type TabTriggerSlotProps,
} from "expo-router/ui";
import type { ComponentProps } from "react";
import { Pressable, Text, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { withUniwind } from "uniwind";

import { TopBar } from "@/components/top-bar";

const Icon = withUniwind(Feather);

type TabButtonProps = Omit<TabTriggerSlotProps, "ref"> &
  Pick<ComponentProps<typeof Pressable>, "ref"> & {
    icon: ComponentProps<typeof Feather>["name"];
    label: string;
  };

// style is dropped on purpose: TabTrigger's default style would override className
function TabButton({
  icon,
  label,
  isFocused,
  style,
  ...props
}: TabButtonProps) {
  const color = isFocused ? "text-black dark:text-white" : "text-neutral-500";
  return (
    <Pressable
      {...props}
      accessibilityRole="tab"
      accessibilityState={{ selected: isFocused }}
      className="flex-1 items-center gap-1 py-2"
    >
      <Icon name={icon} size={18} className={color} />
      <Text className={`text-xs ${color}`}>{label}</Text>
    </Pressable>
  );
}

export default function TabsLayout() {
  const { bottom } = useSafeAreaInsets();

  return (
    <Tabs>
      <TopBar />
      <TabSlot />
      <TabList asChild>
        <View
          className="flex-row items-center border-t border-neutral-200 bg-white dark:border-neutral-800 dark:bg-black"
          style={{ paddingBottom: bottom }}
        >
          <TabTrigger name="index" href="/" asChild>
            <TabButton icon="grid" label="Home" />
          </TabTrigger>
          <TabTrigger name="expenses" href="/expenses" asChild>
            <TabButton icon="file-text" label="Expenses" />
          </TabTrigger>

          <Link href="/add-expense" asChild>
            <Pressable
              accessibilityRole="button"
              accessibilityLabel="Add expense"
              className="mx-3 my-2 size-11 items-center justify-center rounded-xl bg-black dark:bg-white"
            >
              <Icon
                name="plus"
                size={22}
                className="text-white dark:text-black"
              />
            </Pressable>
          </Link>

          <TabTrigger name="budgets" href="/budgets" asChild>
            <TabButton icon="target" label="Budgets" />
          </TabTrigger>
          <TabTrigger name="more" href="/more" asChild>
            <TabButton icon="menu" label="More" />
          </TabTrigger>
        </View>
      </TabList>
    </Tabs>
  );
}
