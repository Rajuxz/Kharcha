import { ThemedText } from "@/components/themed-text";
import { ThemedView } from "@/components/themed-view";

export default function ExpensesScreen() {
  return (
    <ThemedView className="flex-1 items-center justify-center">
      <ThemedText type="subtitle">Expenses</ThemedText>
    </ThemedView>
  );
}
