import { ThemedText } from "@/components/themed-text";
import { ThemedView } from "@/components/themed-view";

export default function BudgetsScreen() {
  return (
    <ThemedView className="flex-1 items-center justify-center">
      <ThemedText type="subtitle">Budgets</ThemedText>
    </ThemedView>
  );
}
