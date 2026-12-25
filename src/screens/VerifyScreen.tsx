import React, { useEffect, useRef, useState } from 'react';
import {
  Animated,
  Pressable,
  Text,
  TextInput,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import {
  Check,
  ChevronLeft,
  MessageSquare,
  ShieldCheck,
  Smartphone,
} from 'lucide-react-native';

import { ZestIcon } from '../components/ZestLogo';

interface VerifyScreenProps {
  phoneDisplay: string;
  onBack: () => void;
  onVerified: () => void;
}

const DEMO_CODE = '504752';

export function VerifyScreen({
  phoneDisplay,
  onBack,
  onVerified,
}: VerifyScreenProps) {
  const [digits, setDigits] = useState(['', '', '', '', '', '']);
  const [secondsLeft, setSecondsLeft] = useState(30);
  const [showNotification, setShowNotification] = useState(false);
  const inputRefs = useRef<(TextInput | null)[]>([]);
  const bannerY = useRef(new Animated.Value(-110)).current;

  useEffect(() => {
    const timer = setTimeout(() => {
      setShowNotification(true);
      Animated.spring(bannerY, {
        toValue: 0,
        tension: 65,
        friction: 9,
        useNativeDriver: true,
      }).start();
    }, 900);

    return () => clearTimeout(timer);
  }, [bannerY]);

  useEffect(() => {
    if (secondsLeft <= 0) return;
    const interval = setInterval(() => {
      setSecondsLeft((prev) => Math.max(0, prev - 1));
    }, 1000);
    return () => clearInterval(interval);
  }, [secondsLeft]);

  const handleChangeDigit = (index: number, value: string) => {
    const clean = value.replace(/\D/g, '');
    if (clean.length > 1) {
      const split = clean.slice(0, 6).split('');
      const next = [...digits];
      split.forEach((char, idx) => {
        if (idx < 6) next[idx] = char;
      });
      setDigits(next);
      if (next.every((d) => d !== '')) {
        setTimeout(onVerified, 250);
      }
      return;
    }

    const next = [...digits];
    next[index] = clean;
    setDigits(next);

    if (clean && index < 5) {
      inputRefs.current[index + 1]?.focus();
    }

    if (next.every((d) => d !== '')) {
      setTimeout(onVerified, 250);
    }
  };

  const handleKeyPress = (index: number, key: string) => {
    if (key === 'Backspace' && !digits[index] && index > 0) {
      inputRefs.current[index - 1]?.focus();
    }
  };

  const handleAutoFill = () => {
    setDigits(DEMO_CODE.split(''));
    setTimeout(onVerified, 350);
  };

  const handleResend = () => {
    if (secondsLeft > 0) return;
    setSecondsLeft(30);
    setShowNotification(true);
    bannerY.setValue(-110);
    Animated.spring(bannerY, {
      toValue: 0,
      tension: 65,
      friction: 9,
      useNativeDriver: true,
    }).start();
  };

  const formattedSeconds = `0:${secondsLeft.toString().padStart(2, '0')}`;

  return (
    <SafeAreaView className="flex-1 bg-white">
      {/* Simulated Push Notification Banner */}
      {showNotification && (
        <Animated.View
          style={{ transform: [{ translateY: bannerY }] }}
          className="absolute left-4 right-4 top-12 z-50">
          <Pressable
            onPress={handleAutoFill}
            className="flex-row items-center gap-3 rounded-2xl border border-[#E5E7EB] bg-white/95 p-3.5 shadow-lg">
            <View className="h-10 w-10 items-center justify-center rounded-xl bg-[#F3F4F6]">
              <ZestIcon size={22} color="#111111" />
            </View>
            <View className="flex-1">
              <View className="flex-row items-center justify-between">
                <Text className="text-sm font-bold text-[#111111]">Zest</Text>
                <Text className="text-xs text-[#9CA3AF]">now</Text>
              </View>
              <Text className="text-sm text-[#374151]">
                Your Zest code is <Text className="font-bold">{DEMO_CODE}</Text>
              </Text>
            </View>
          </Pressable>
        </Animated.View>
      )}

      <View className="flex-1 px-6">
        {/* Top Bar */}
        <View className="flex-row items-center justify-between py-3">
          <Pressable
            onPress={onBack}
            className="h-10 w-10 items-center justify-center rounded-full bg-[#F3F4F6]">
            <ChevronLeft size={20} color="#111111" />
          </Pressable>
          <Text className="text-sm font-medium text-[#6B7280]">Step 2 of 2</Text>
        </View>

        {/* Stepper */}
        <View className="my-4 flex-row items-center justify-center px-10">
          <View className="items-center gap-1.5">
            <View className="h-10 w-10 items-center justify-center rounded-full bg-[#111111]">
              <Check size={18} color="#FFFFFF" strokeWidth={2.8} />
            </View>
            <Text className="text-xs font-semibold text-[#111111]">You</Text>
          </View>

          <View className="mx-3 mb-5 h-[2px] flex-1 bg-[#111111]" />

          <View className="items-center gap-1.5">
            <View className="h-10 w-10 items-center justify-center rounded-full bg-[#111111]">
              <ShieldCheck size={18} color="#FFFFFF" />
            </View>
            <Text className="text-xs font-semibold text-[#111111]">Verify</Text>
          </View>
        </View>

        {/* Phone SMS Illustration */}
        <View className="mb-4 mt-4">
          <View className="h-14 w-14 items-center justify-center rounded-2xl bg-[#F3F4F6]">
            <Smartphone size={26} color="#111111" />
            <View className="absolute -right-1 -top-1 rounded-full bg-[#111111] p-1">
              <MessageSquare size={10} color="#FFFFFF" />
            </View>
          </View>
        </View>

        {/* Title */}
        <View className="mb-7 gap-1.5">
          <Text className="text-2xl font-bold tracking-tight text-[#111111]">
            Verify your number
          </Text>
          <Text className="text-sm leading-5 text-[#6B7280]">
            Enter the 6-digit code sent to{' '}
            <Text className="font-semibold text-[#111111]">{phoneDisplay}</Text>
          </Text>
        </View>

        {/* 6-Digit OTP Boxes */}
        <View className="flex-row justify-between gap-2">
          {digits.map((digit, index) => (
            <TextInput
              key={index}
              ref={(ref) => {
                inputRefs.current[index] = ref;
              }}
              value={digit}
              onChangeText={(val) => handleChangeDigit(index, val)}
              onKeyPress={({ nativeEvent }) => handleKeyPress(index, nativeEvent.key)}
              keyboardType="number-pad"
              maxLength={6}
              className={`h-14 flex-1 rounded-2xl border text-center text-xl font-bold text-[#111111] ${
                digit ? 'border-[#111111] bg-white' : 'border-[#E5E7EB] bg-[#F9FAFB]'
              }`}
            />
          ))}
        </View>

        {/* Resend / Change */}
        <View className="mt-8 items-center gap-2">
          <Pressable onPress={handleResend} disabled={secondsLeft > 0}>
            <Text className="text-sm text-[#6B7280]">
              Didn&apos;t get it?{' '}
              <Text className="font-semibold text-[#111111]">
                {secondsLeft > 0 ? `Resend in ${formattedSeconds}` : 'Resend code'}
              </Text>
            </Text>
          </Pressable>

          <Pressable onPress={onBack}>
            <Text className="text-sm font-medium text-[#6B7280]">
              Wrong number? <Text className="font-semibold text-[#111111]">Change it</Text>
            </Text>
          </Pressable>
        </View>
      </View>
    </SafeAreaView>
  );
}
