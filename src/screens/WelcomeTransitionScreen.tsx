import React, { useEffect, useRef } from 'react';
import { Animated, Easing, Text, View } from 'react-native';

interface WelcomeTransitionScreenProps {
  name: string;
  onFinish: () => void;
}

export function WelcomeTransitionScreen({
  name,
  onFinish,
}: WelcomeTransitionScreenProps) {
  const circleScale = useRef(new Animated.Value(0.2)).current;
  const textOpacity = useRef(new Animated.Value(0)).current;
  const fadeOut = useRef(new Animated.Value(1)).current;

  const firstName = name.trim().split(' ')[0] || 'there';

  useEffect(() => {
    Animated.sequence([
      Animated.parallel([
        Animated.timing(circleScale, {
          toValue: 1,
          duration: 500,
          easing: Easing.out(Easing.cubic),
          useNativeDriver: true,
        }),
        Animated.timing(textOpacity, {
          toValue: 1,
          duration: 380,
          delay: 120,
          useNativeDriver: true,
        }),
      ]),
      Animated.delay(750),
      Animated.timing(fadeOut, {
        toValue: 0,
        duration: 250,
        useNativeDriver: true,
      }),
    ]).start(() => onFinish());
  }, [circleScale, fadeOut, onFinish, textOpacity]);

  return (
    <Animated.View
      style={{ opacity: fadeOut }}
      className="flex-1 items-center justify-center bg-white">
      <View className="items-center gap-6">
        <Animated.View
          style={{ transform: [{ scale: circleScale }] }}
          className="h-16 w-16 rounded-full bg-[#111111]"
        />
        <Animated.Text
          style={{ opacity: textOpacity }}
          className="text-2xl font-medium tracking-tight text-[#9CA3AF]">
          Welcome to Zest{' '}
          <Text className="font-bold text-[#111111]">{firstName}</Text>
        </Animated.Text>
      </View>
    </Animated.View>
  );
}
