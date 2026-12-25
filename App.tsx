import { useState } from 'react';
import { StatusBar } from 'expo-status-bar';
import { SafeAreaProvider } from 'react-native-safe-area-context';

import './global.css';
import { HomeScreen } from './src/screens/HomeScreen';
import { SignUpScreen } from './src/screens/SignUpScreen';
import { SplashScreen } from './src/screens/SplashScreen';
import { VerifyScreen } from './src/screens/VerifyScreen';
import { WelcomeScreen } from './src/screens/WelcomeScreen';
import { WelcomeTransitionScreen } from './src/screens/WelcomeTransitionScreen';
import { AppScreen, UserData } from './src/types/zest';

const INITIAL_USER: UserData = {
  fullName: '',
  email: '',
  countryCode: '+60',
  phone: '',
  role: 'rider',
};

export default function App() {
  const [screen, setScreen] = useState<AppScreen>('splash');
  const [user, setUser] = useState<UserData>(INITIAL_USER);

  const handleQuickLogin = () => {
    setUser((prev) => ({
      ...prev,
      fullName: prev.fullName || 'Bryan',
      email: prev.email || 'bryan@zest.app',
      phone: prev.phone || '12-292 2756',
    }));
    setScreen('welcome-transition');
  };

  return (
    <SafeAreaProvider>
      <StatusBar style="dark" />
      {screen === 'splash' && (
        <SplashScreen onFinish={() => setScreen('welcome')} />
      )}

      {screen === 'welcome' && (
        <WelcomeScreen
          role={user.role}
          onChangeRole={(role) => setUser((prev) => ({ ...prev, role }))}
          onCreateAccount={() => setScreen('signup')}
          onLogIn={handleQuickLogin}
        />
      )}

      {screen === 'signup' && (
        <SignUpScreen
          initialData={user}
          onBack={() => setScreen('welcome')}
          onContinue={(partial) => {
            setUser((prev) => ({ ...prev, ...partial }));
            setScreen('verify');
          }}
          onLogIn={handleQuickLogin}
        />
      )}

      {screen === 'verify' && (
        <VerifyScreen
          phoneDisplay={`${user.countryCode} ${user.phone || '12-292 2756'}`}
          onBack={() => setScreen('signup')}
          onVerified={() => setScreen('welcome-transition')}
        />
      )}

      {screen === 'welcome-transition' && (
        <WelcomeTransitionScreen
          name={user.fullName || 'Bryan'}
          onFinish={() => setScreen('home')}
        />
      )}

      {screen === 'home' && (
        <HomeScreen
          user={user}
          onSignOut={() => {
            setUser(INITIAL_USER);
            setScreen('welcome');
          }}
        />
      )}
    </SafeAreaProvider>
  );
}
