import { Stack } from "expo-router";
import { useTheme } from "../themes/Theme";

export default function RootLayout() {
  const {colors} = useTheme();
  return <Stack >
    <Stack.Screen name="index" options={{ title: "BMI Calculator", headerStyle: { backgroundColor: colors.statusBarColor }}} />
  </Stack>;
}
