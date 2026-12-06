import 'react-native-gesture-handler';
import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { colors } from '../constants/theme';

const formHeader = {
  headerStyle: { backgroundColor: colors.bg },
  headerShadowVisible: false,
  headerTintColor: colors.text,
  headerTitleStyle: { fontWeight: '600', fontSize: 17 },
  contentStyle: { backgroundColor: colors.bg },
};

export default function RootLayout() {
  return (
    <>
      <StatusBar style="dark" />
      <Stack screenOptions={{ headerShown: false }}>
        <Stack.Screen name="index" />
        <Stack.Screen name="login" />
        <Stack.Screen name="(tabs)" />
        <Stack.Screen
          name="edit-task"
          options={{
            ...formHeader,
            headerShown: true,
            presentation: 'modal',
            title: 'Task',
          }}
        />
        <Stack.Screen
          name="edit-category"
          options={{
            ...formHeader,
            headerShown: true,
            presentation: 'modal',
            title: 'Category',
          }}
        />
        <Stack.Screen
          name="category-tasks"
          options={{
            ...formHeader,
            headerShown: true,
            title: 'Category Tasks',
          }}
        />
      </Stack>
    </>
  );
}
