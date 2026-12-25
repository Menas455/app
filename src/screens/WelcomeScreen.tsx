import React from 'react';
import { Image, Pressable, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import {
  Banknote,
  Car,
  Clock,
  Disc,
  MapPin,
  Navigation,
  Zap,
} from 'lucide-react-native';

import { ZestLogo } from '../components/ZestLogo';
import { UserRole } from '../types/zest';

interface WelcomeScreenProps {
  role: UserRole;
  onChangeRole: (role: UserRole) => void;
  onCreateAccount: () => void;
  onLogIn: () => void;
}

const RIDER_FEATURES = [
  { id: 'pickup', label: 'Fast pickup', Icon: Car },
  { id: 'tracking', label: 'Live tracking', Icon: Navigation },
  { id: 'payment', label: 'Card or cash', Icon: Banknote },
];

const DRIVER_FEATURES = [
  { id: 'hours', label: 'Your hours', Icon: Clock },
  { id: 'trips', label: 'Nearby trips', Icon: MapPin },
  { id: 'payouts', label: 'Fast payouts', Icon: Zap },
];

export function WelcomeScreen({
  role,
  onChangeRole,
  onCreateAccount,
  onLogIn,
}: WelcomeScreenProps) {
  const isDriver = role === 'driver';
  const features = isDriver ? DRIVER_FEATURES : RIDER_FEATURES;

  return (
    <SafeAreaView className="flex-1 bg-white">
      <View className="flex-1 justify-between px-6 pb-6 pt-3">
        {/* Top Brand */}
        <View className="flex-row items-center justify-between">
          <ZestLogo size={26} wordmarkSize={24} />
        </View>

        {/* Center Hero Illustration */}
        <View className="items-center justify-center py-2">
          <Image
            source={
              isDriver
                ? require('../../assets/illustrations/drive-earn.jpg')
                : require('../../assets/illustrations/get-a-ride.jpg')
            }
            style={{ width: '100%', height: 225 }}
            resizeMode="contain"
          />
        </View>

        {/* Bottom Controls */}
        <View className="gap-5">
          {/* Role Segmented Control */}
          <View className="flex-row rounded-2xl bg-[#F3F4F6] p-1.5">
            <Pressable
              onPress={() => onChangeRole('rider')}
              className={`flex-1 flex-row items-center justify-center gap-2 rounded-xl py-3 ${
                !isDriver ? 'bg-white shadow-sm' : ''
              }`}>
              <Car size={17} color={!isDriver ? '#111111' : '#6B7280'} />
              <Text
                className={`text-sm font-semibold ${
                  !isDriver ? 'text-[#111111]' : 'text-[#6B7280]'
                }`}>
                Get a ride
              </Text>
            </Pressable>

            <Pressable
              onPress={() => onChangeRole('driver')}
              style={isDriver ? { backgroundColor: '#4B632B' } : undefined}
              className="flex-1 flex-row items-center justify-center gap-2 rounded-xl py-3">
              <Disc size={17} color={isDriver ? '#FFFFFF' : '#6B7280'} />
              <Text
                className={`text-sm font-semibold ${
                  isDriver ? 'text-white' : 'text-[#6B7280]'
                }`}>
                Drive & earn
              </Text>
            </Pressable>
          </View>

          {/* Feature Section */}
          <View className="gap-3">
            <Text className="text-center text-base font-medium text-[#4B5563]">
              {isDriver ? 'Make money on your own time' : 'Book a car in a few taps'}
            </Text>

            <View className="flex-row gap-2.5">
              {features.map(({ id, label, Icon }) => (
                <View
                  key={id}
                  className="flex-1 items-center gap-2 rounded-2xl border border-[#E5E7EB] bg-[#FAFAFA] px-2 py-3.5">
                  <View className="h-9 w-9 items-center justify-center rounded-xl bg-white shadow-sm">
                    <Icon size={18} color={isDriver ? '#4B632B' : '#111111'} />
                  </View>
                  <Text
                    numberOfLines={1}
                    className="text-xs font-semibold text-[#1F2937]">
                    {label}
                  </Text>
                </View>
              ))}
            </View>
          </View>

          {/* Action Buttons */}
          <View className="gap-3 pt-1">
            <Pressable
              onPress={onCreateAccount}
              style={{ backgroundColor: isDriver ? '#4B632B' : '#111111' }}
              className="items-center justify-center rounded-2xl py-4 active:opacity-90">
              <Text className="text-base font-bold text-white">
                {isDriver ? 'Sign Up to Drive' : 'Create Account'}
              </Text>
            </Pressable>

            <Pressable
              onPress={onLogIn}
              className="items-center justify-center rounded-2xl border border-[#E5E7EB] bg-white py-4 active:bg-[#F9FAFB]">
              <Text className="text-base font-semibold text-[#111111]">Log In</Text>
            </Pressable>
          </View>
        </View>
      </View>
    </SafeAreaView>
  );
}
