import { Stack } from 'expo-router';

export default function Layout() {
  return (
    <Stack>
      <Stack.Screen name="index" options={{ title: 'First screen' }} />
      <Stack.Screen name="second" options={{ title: 'Second screen' }} />
    </Stack>
  );
}
