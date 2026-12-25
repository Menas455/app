import React, { useMemo, useState } from 'react';
import {
  KeyboardAvoidingView,
  Platform,
  Pressable,
  ScrollView,
  Text,
  TextInput,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import {
  Check,
  CheckCircle2,
  ChevronDown,
  ChevronLeft,
  Eye,
  EyeOff,
  Lock,
  Mail,
  ShieldCheck,
  User,
} from 'lucide-react-native';

import { UserData } from '../types/zest';

interface SignUpScreenProps {
  initialData: UserData;
  onBack: () => void;
  onContinue: (data: Partial<UserData>) => void;
  onLogIn: () => void;
}

const COUNTRY_CODES = [
  { flag: '🇲🇾', code: '+60', label: 'MY' },
  { flag: '🇺🇸', code: '+1', label: 'US' },
  { flag: '🇩🇴', code: '+1', label: 'DO' },
  { flag: '🇲🇽', code: '+52', label: 'MX' },
  { flag: '🇪🇸', code: '+34', label: 'ES' },
];

export function SignUpScreen({
  initialData,
  onBack,
  onContinue,
  onLogIn,
}: SignUpScreenProps) {
  const [fullName, setFullName] = useState(initialData.fullName);
  const [email, setEmail] = useState(initialData.email);
  const [countryIndex, setCountryIndex] = useState(0);
  const [phone, setPhone] = useState(initialData.phone);
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [agreed, setAgreed] = useState(false);

  const selectedCountry = COUNTRY_CODES[countryIndex];

  const isNameValid = fullName.trim().length >= 2;
  const isEmailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim());
  const isPhoneValid = phone.replace(/\D/g, '').length >= 7;

  const passwordStrength = useMemo(() => {
    if (password.length === 0) {
      return { level: 0, label: '', hint: '', color: '#E5E7EB', width: '0%' as const };
    }
    if (password.length < 6) {
      return {
        level: 1,
        label: 'Too short',
        hint: 'Use at least 6 characters',
        color: '#EF4444',
        width: '30%' as const,
      };
    }
    const hasUpper = /[A-Z]/.test(password);
    const hasNumOrSymbol = /[\d\W]/.test(password);
    if (password.length >= 8 && (hasUpper || hasNumOrSymbol)) {
      return {
        level: 3,
        label: 'Strong',
        hint: 'Great, that one is hard to guess',
        color: '#22C55E',
        width: '100%' as const,
      };
    }
    return {
      level: 2,
      label: 'Medium',
      hint: 'Add a number or uppercase letter',
      color: '#F59E0B',
      width: '65%' as const,
    };
  }, [password]);

  const canContinue =
    isNameValid && isEmailValid && isPhoneValid && password.length >= 6 && agreed;

  const handleSubmit = () => {
    if (!canContinue) return;
    onContinue({
      fullName: fullName.trim(),
      email: email.trim(),
      countryCode: selectedCountry.code,
      phone: phone.trim(),
    });
  };

  return (
    <SafeAreaView className="flex-1 bg-white">
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
        className="flex-1">
        <ScrollView
          className="flex-1 px-6"
          contentContainerStyle={{ paddingBottom: 32 }}
          keyboardShouldPersistTaps="handled">
          {/* Top Navigation */}
          <View className="flex-row items-center justify-between py-3">
            <Pressable
              onPress={onBack}
              className="h-10 w-10 items-center justify-center rounded-full bg-[#F3F4F6]">
              <ChevronLeft size={20} color="#111111" />
            </Pressable>
            <Text className="text-sm font-medium text-[#6B7280]">Step 1 of 2</Text>
          </View>

          {/* Stepper */}
          <View className="my-4 flex-row items-center justify-center px-10">
            <View className="items-center gap-1.5">
              <View className="h-10 w-10 items-center justify-center rounded-full bg-[#111111]">
                <User size={18} color="#FFFFFF" />
              </View>
              <Text className="text-xs font-semibold text-[#111111]">You</Text>
            </View>

            <View className="mx-3 mb-5 h-[2px] flex-1 bg-[#E5E7EB]" />

            <View className="items-center gap-1.5">
              <View className="h-10 w-10 items-center justify-center rounded-full bg-[#F3F4F6]">
                <ShieldCheck size={18} color="#9CA3AF" />
              </View>
              <Text className="text-xs font-medium text-[#9CA3AF]">Verify</Text>
            </View>
          </View>

          {/* Heading */}
          <View className="mb-6 mt-2 gap-1.5">
            <Text className="text-2xl font-bold tracking-tight text-[#111111]">
              Create your account
            </Text>
            <Text className="text-sm leading-5 text-[#6B7280]">
              It takes a minute. We&apos;ll text you a code to confirm your number.
            </Text>
          </View>

          {/* Form Fields */}
          <View className="gap-3.5">
            {/* Full Name */}
            <View className="flex-row items-center gap-3 rounded-2xl border border-[#E5E7EB] bg-[#F9FAFB] px-4 py-3.5">
              <User size={18} color="#9CA3AF" />
              <TextInput
                value={fullName}
                onChangeText={setFullName}
                placeholder="Full name"
                placeholderTextColor="#9CA3AF"
                autoCapitalize="words"
                className="flex-1 text-base text-[#111111]"
              />
              {isNameValid && <CheckCircle2 size={18} color="#22C55E" />}
            </View>

            {/* Email */}
            <View className="flex-row items-center gap-3 rounded-2xl border border-[#E5E7EB] bg-[#F9FAFB] px-4 py-3.5">
              <Mail size={18} color="#9CA3AF" />
              <TextInput
                value={email}
                onChangeText={setEmail}
                placeholder="Email address"
                placeholderTextColor="#9CA3AF"
                keyboardType="email-address"
                autoCapitalize="none"
                className="flex-1 text-base text-[#111111]"
              />
              {isEmailValid && <CheckCircle2 size={18} color="#22C55E" />}
            </View>

            {/* Phone Number */}
            <View className="flex-row items-center gap-2.5 rounded-2xl border border-[#E5E7EB] bg-[#F9FAFB] px-4 py-3.5">
              <Pressable
                onPress={() => setCountryIndex((prev) => (prev + 1) % COUNTRY_CODES.length)}
                className="flex-row items-center gap-1 border-r border-[#E5E7EB] pr-2.5">
                <Text className="text-base">{selectedCountry.flag}</Text>
                <Text className="text-sm font-semibold text-[#111111]">
                  {selectedCountry.code}
                </Text>
                <ChevronDown size={14} color="#6B7280" />
              </Pressable>
              <TextInput
                value={phone}
                onChangeText={setPhone}
                placeholder="12-345 6789"
                placeholderTextColor="#9CA3AF"
                keyboardType="phone-pad"
                className="flex-1 text-base text-[#111111]"
              />
              {isPhoneValid && <CheckCircle2 size={18} color="#22C55E" />}
            </View>

            {/* Password */}
            <View className="gap-2">
              <View className="flex-row items-center gap-3 rounded-2xl border border-[#E5E7EB] bg-[#F9FAFB] px-4 py-3.5">
                <Lock size={18} color="#9CA3AF" />
                <TextInput
                  value={password}
                  onChangeText={setPassword}
                  placeholder="Password"
                  placeholderTextColor="#9CA3AF"
                  secureTextEntry={!showPassword}
                  className="flex-1 text-base text-[#111111]"
                />
                <Pressable onPress={() => setShowPassword((prev) => !prev)}>
                  {showPassword ? (
                    <EyeOff size={18} color="#6B7280" />
                  ) : (
                    <Eye size={18} color="#6B7280" />
                  )}
                </Pressable>
              </View>

              {password.length > 0 && (
                <View className="gap-1.5 px-1">
                  <View className="flex-row items-center gap-2">
                    <View className="h-1.5 flex-1 overflow-hidden rounded-full bg-[#E5E7EB]">
                      <View
                        style={{
                          width: passwordStrength.width,
                          backgroundColor: passwordStrength.color,
                        }}
                        className="h-full rounded-full"
                      />
                    </View>
                    <Text
                      style={{ color: passwordStrength.color }}
                      className="text-xs font-semibold">
                      {passwordStrength.label}
                    </Text>
                  </View>
                  <Text className="text-xs text-[#6B7280]">{passwordStrength.hint}</Text>
                </View>
              )}
            </View>
          </View>

          {/* Terms */}
          <Pressable
            onPress={() => setAgreed((prev) => !prev)}
            className="mt-5 flex-row items-center gap-3">
            <View
              className={`h-5 w-5 items-center justify-center rounded-md border ${
                agreed ? 'border-[#111111] bg-[#111111]' : 'border-[#D1D5DB] bg-white'
              }`}>
              {agreed && <Check size={13} color="#FFFFFF" strokeWidth={3} />}
            </View>
            <Text className="flex-1 text-xs leading-5 text-[#6B7280]">
              I agree to Zest&apos;s{' '}
              <Text className="font-semibold text-[#111111]">Terms of Service</Text> and{' '}
              <Text className="font-semibold text-[#111111]">Privacy Policy</Text>
            </Text>
          </Pressable>

          {/* Continue Button */}
          <Pressable
            onPress={handleSubmit}
            disabled={!canContinue}
            className={`mt-6 items-center justify-center rounded-2xl py-4 ${
              canContinue ? 'bg-[#111111]' : 'bg-[#D1D5DB]'
            }`}>
            <Text className="text-base font-bold text-white">Continue</Text>
          </Pressable>

          {/* Footer */}
          <View className="mt-5 flex-row items-center justify-center gap-1">
            <Text className="text-sm text-[#6B7280]">Already have an account?</Text>
            <Pressable onPress={onLogIn}>
              <Text className="text-sm font-bold text-[#111111]">Log In</Text>
            </Pressable>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}
