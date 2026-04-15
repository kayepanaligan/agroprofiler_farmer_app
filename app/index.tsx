import { Redirect } from 'expo-router';
import { useAuth } from '../lib/store';
import { useState } from 'react';
import SplashScreen from './splash';

export default function Index() {
  const { isAuthenticated } = useAuth();
  const [splashFinished, setSplashFinished] = useState(false);

  // Show splash screen first
  if (!splashFinished) {
    return <SplashScreen onFinish={() => setSplashFinished(true)} />;
  }

  // After splash, redirect based on auth status
  if (!isAuthenticated) {
    return <Redirect href="/(auth)/login" />;
  }

  return <Redirect href="/(tabs)" />;
}

