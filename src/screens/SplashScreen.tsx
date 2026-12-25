import React, { useEffect, useRef } from 'react';
import { Animated, Easing, View } from 'react-native';

import { ZestIcon } from '../components/ZestLogo';

interface SplashScreenProps {
  onFinish: () => void;
}

export function SplashScreen({ onFinish }: SplashScreenProps) {
  const iconScale = useRef(new Animated.Value(0.6)).current;
  const iconOpacity = useRef(new Animated.Value(0)).current;
  const textOpacity = useRef(new Animated.Value(0)).current;
  const textTranslateX = useRef(new Animated.Value(12)).current;
  const screenOpacity = useRef(new Animated.Value(1)).current;

  useEffect(() => {
    Animated.sequence([
      Animated.parallel([
        Animated.spring(iconScale, {
          toValue: 1,
          tension: 70,
          friction: 7,
          useNativeDriver: true,
        }),
        Animated.timing(iconOpacity, {
          toValue: 1,
          duration: 320,
          useNativeDriver: true,
        }),
      ]),
      Animated.parallel([
        Animated.timing(textOpacity, {
          toValue: 1,
          duration: 300,
          easing: Easing.out(Easing.cubic),
          useNativeDriver: true,
        }),
        Animated.timing(textTranslateX, {
          toValue: 0,
          duration: 300,
          easing: Easing.out(Easing.cubic),
          useNativeDriver: true,
        }),
      ]),
      Animated.delay(950),
      Animated.timing(screenOpacity, {
        toValue: 0,
        duration: 280,
        useNativeDriver: true,
      }),
    ]).start(() => onFinish());
  }, [iconOpacity, iconScale, onFinish, screenOpacity, textOpacity, textTranslateX]);

  return (
    <Animated.View
      style={{ opacity: screenOpacity }}
      className="flex-1 items-center justify-center bg-white">
      <View className="flex-row items-center gap-2.5">
        <Animated.View style={{ opacity: iconOpacity, transform: [{ scale: iconScale }] }}>
          <ZestIcon size={44} color="#111111" />
        </Animated.View>
        <Animated.Text
          style={{
            opacity: textOpacity,
            transform: [{ translateX: textTranslateX }],
            fontSize: 38,
            letterSpacing: -1.2,
          }}
          className="font-extrabold text-[#111111]">
          zest
        </Animated.Text>
      </View>
    </Animated.View>
  );
}
