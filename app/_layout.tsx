import '@/src/services/geofencing';

import { useFonts } from 'expo-font';
import { Stack, useRouter } from 'expo-router';
import * as SplashScreen from 'expo-splash-screen';
import { useEffect } from 'react';
import 'react-native-reanimated';

import { PlacesProvider } from '@/src/context/PlacesContext';
import { addNotificationResponseListener } from '@/src/services/notifications';

export {
  ErrorBoundary,
} from 'expo-router';

SplashScreen.preventAutoHideAsync();

function NotificationBootstrap() {
  const router = useRouter();

  useEffect(() => {
    const subscription = addNotificationResponseListener((placeId) => {
      router.push(`/place/${placeId}`);
    });
    return () => subscription.remove();
  }, [router]);

  return null;
}

export default function RootLayout() {
  const [loaded, error] = useFonts({
    SpaceMono: require('../assets/fonts/SpaceMono-Regular.ttf'),
  });

  useEffect(() => {
    if (error) throw error;
  }, [error]);

  useEffect(() => {
    if (loaded) {
      SplashScreen.hideAsync();
    }
  }, [loaded]);

  if (!loaded) {
    return null;
  }

  return (
    <PlacesProvider>
      <NotificationBootstrap />
      <Stack>
        <Stack.Screen name="index" options={{ headerShown: false }} />
        <Stack.Screen
          name="add-reminder"
          options={{ presentation: 'modal', title: 'Add Reminder' }}
        />
        <Stack.Screen name="todo-list" options={{ title: 'All Tasks' }} />
        <Stack.Screen name="settings" options={{ title: 'Settings' }} />
        <Stack.Screen name="place/[id]" options={{ title: 'Place Checklist' }} />
      </Stack>
    </PlacesProvider>
  );
}
