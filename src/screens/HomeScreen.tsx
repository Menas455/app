import React, { useState } from 'react';
import {
  Image,
  Modal,
  Pressable,
  ScrollView,
  Text,
  TextInput,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import {
  ArrowRight,
  Bell,
  Briefcase,
  CalendarClock,
  CalendarDays,
  Car,
  ChevronDown,
  ChevronRight,
  Clock,
  Home,
  KeyRound,
  LogOut,
  MapPin,
  MessageCircle,
  Package,
  Search,
  User,
  X,
} from 'lucide-react-native';

import { ZestIcon } from '../components/ZestLogo';
import { HomeTab, UserData } from '../types/zest';

interface HomeScreenProps {
  user: UserData;
  onSignOut: () => void;
}

const SUGGESTIONS = [
  { id: 'ride', label: 'Ride', Icon: Car, tint: '#111111', bg: '#F3F4F6' },
  { id: 'package', label: 'Package', Icon: Package, tint: '#92400E', bg: '#FEF3C7' },
  { id: 'reserve', label: 'Reserve', Icon: CalendarClock, tint: '#1D4ED8', bg: '#DBEAFE' },
  { id: 'rent', label: 'Rent', Icon: KeyRound, tint: '#374151', bg: '#E5E7EB' },
];

const SCHEDULE_OPTIONS = ['Now', 'In 15 min', 'Later'];

export function HomeScreen({ user, onSignOut }: HomeScreenProps) {
  const [activeTab, setActiveTab] = useState<HomeTab>('home');
  const [scheduleIdx, setScheduleIdx] = useState(0);
  const [bookingModal, setBookingModal] = useState<string | null>(null);
  const [destination, setDestination] = useState('');
  const [rideConfirmed, setRideConfirmed] = useState(false);

  const firstName = user.fullName.trim().split(' ')[0] || 'Bryan';
  const initial = firstName.charAt(0).toUpperCase();

  const openBooking = (presetDestination: string) => {
    setDestination(presetDestination);
    setRideConfirmed(false);
    setBookingModal(presetDestination || 'Where to?');
  };

  return (
    <SafeAreaView className="flex-1 bg-white">
      {/* Main Content */}
      {activeTab === 'home' && (
        <ScrollView
          className="flex-1"
          contentContainerStyle={{ paddingBottom: 24 }}
          showsVerticalScrollIndicator={false}>
          {/* Top Location + Profile Header */}
          <View className="flex-row items-center justify-between px-5 pb-3 pt-2">
            <Pressable className="flex-row items-center gap-2">
              <ZestIcon size={22} color="#111111" />
              <Text className="text-sm font-semibold text-[#111111]">
                Queens, New York
              </Text>
              <ChevronDown size={15} color="#6B7280" />
            </Pressable>

            <View className="flex-row items-center gap-3">
              <Pressable className="relative h-9 w-9 items-center justify-center rounded-full bg-[#F3F4F6]">
                <Bell size={18} color="#111111" />
                <View className="absolute right-2 top-2 h-2 w-2 rounded-full bg-[#EF4444]" />
              </Pressable>
              <Pressable
                onPress={() => setActiveTab('profile')}
                className="h-9 w-9 items-center justify-center rounded-full bg-[#111111]">
                <Text className="text-sm font-bold text-white">{initial}</Text>
              </Pressable>
            </View>
          </View>

          {/* Greeting */}
          <View className="px-5 pb-4 pt-1">
            <Text className="text-2xl font-bold tracking-tight text-[#111111]">
              Good morning, {firstName}
            </Text>
          </View>

          {/* Where to? Search Bar */}
          <View className="px-5 pb-4">
            <View className="flex-row items-center rounded-2xl border border-[#E5E7EB] bg-[#F3F4F6] py-2 pl-4 pr-2">
              <Pressable
                onPress={() => openBooking('')}
                className="flex-1 flex-row items-center gap-3 py-1.5">
                <Search size={19} color="#111111" />
                <Text className="text-base font-medium text-[#6B7280]">Where to?</Text>
              </Pressable>

              <Pressable
                onPress={() => setScheduleIdx((prev) => (prev + 1) % SCHEDULE_OPTIONS.length)}
                className="flex-row items-center gap-1.5 rounded-xl bg-white px-3 py-2 shadow-sm">
                <Clock size={14} color="#111111" />
                <Text className="text-xs font-semibold text-[#111111]">
                  {SCHEDULE_OPTIONS[scheduleIdx]}
                </Text>
                <ChevronDown size={13} color="#6B7280" />
              </Pressable>
            </View>
          </View>

          {/* Saved Places */}
          <View className="px-5 pb-5">
            <Pressable
              onPress={() => openBooking('Brooklyn, NY, USA')}
              className="flex-row items-center gap-3.5 border-b border-[#F3F4F6] py-3.5">
              <View className="h-10 w-10 items-center justify-center rounded-xl bg-[#F3F4F6]">
                <Home size={18} color="#111111" />
              </View>
              <View className="flex-1">
                <Text className="text-sm font-semibold text-[#111111]">Home</Text>
                <Text className="text-xs text-[#6B7280]">Brooklyn, NY, USA</Text>
              </View>
              <ChevronRight size={17} color="#9CA3AF" />
            </Pressable>

            <Pressable
              onPress={() => openBooking('Financial District, NY')}
              className="flex-row items-center gap-3.5 py-3.5">
              <View className="h-10 w-10 items-center justify-center rounded-xl bg-[#F3F4F6]">
                <Briefcase size={18} color="#111111" />
              </View>
              <View className="flex-1">
                <Text className="text-sm font-semibold text-[#111111]">Work</Text>
                <Text className="text-xs text-[#6B7280]">Financial District, NY</Text>
              </View>
              <ChevronRight size={17} color="#9CA3AF" />
            </Pressable>
          </View>

          {/* Suggestions */}
          <View className="px-5 pb-6">
            <Text className="mb-3 text-base font-bold text-[#111111]">Suggestions</Text>
            <View className="flex-row gap-2.5">
              {SUGGESTIONS.map(({ id, label, Icon, tint, bg }) => (
                <Pressable
                  key={id}
                  onPress={() => openBooking(`${label} request`)}
                  className="flex-1 items-center gap-2 rounded-2xl border border-[#F3F4F6] bg-[#FAFAFA] py-3.5 active:bg-[#F3F4F6]">
                  <View
                    style={{ backgroundColor: bg }}
                    className="h-11 w-11 items-center justify-center rounded-xl">
                    <Icon size={21} color={tint} />
                  </View>
                  <Text className="text-xs font-semibold text-[#111111]">{label}</Text>
                </Pressable>
              ))}
            </View>
          </View>

          {/* Ways to plan with Zest */}
          <View className="px-5">
            <Text className="mb-3 text-base font-bold text-[#111111]">
              Ways to plan with Zest
            </Text>

            <View className="flex-row gap-3">
              <Pressable
                onPress={() => openBooking('Reserve ahead')}
                className="flex-1 overflow-hidden rounded-2xl border border-[#E5E7EB] bg-white">
                <Image
                  source={require('../../assets/illustrations/reserve-ahead.jpg')}
                  style={{ width: '100%', height: 96 }}
                  resizeMode="cover"
                />
                <View className="gap-1 p-3">
                  <View className="flex-row items-center gap-1">
                    <Text className="text-sm font-bold text-[#111111]">Reserve ahead</Text>
                    <ArrowRight size={13} color="#111111" />
                  </View>
                  <Text className="text-xs text-[#6B7280]">Up to 30 days out</Text>
                </View>
              </Pressable>

              <Pressable
                onPress={() => openBooking('Weekend plans')}
                className="flex-1 overflow-hidden rounded-2xl border border-[#E5E7EB] bg-white">
                <Image
                  source={require('../../assets/illustrations/weekend-plans.jpg')}
                  style={{ width: '100%', height: 96 }}
                  resizeMode="cover"
                />
                <View className="gap-1 p-3">
                  <View className="flex-row items-center gap-1">
                    <Text className="text-sm font-bold text-[#111111]">Weekend plans</Text>
                    <ArrowRight size={13} color="#111111" />
                  </View>
                  <Text className="text-xs text-[#6B7280]">Fairs, shows and more</Text>
                </View>
              </Pressable>
            </View>
          </View>
        </ScrollView>
      )}

      {activeTab === 'bookings' && (
        <View className="flex-1 px-5 pt-4">
          <Text className="mb-4 text-2xl font-bold text-[#111111]">Bookings</Text>
          <View className="gap-3">
            <View className="rounded-2xl border border-[#E5E7EB] bg-[#FAFAFA] p-4">
              <View className="mb-1 flex-row items-center justify-between">
                <Text className="text-sm font-bold text-[#111111]">Zest Ride · Brooklyn</Text>
                <Text className="rounded-full bg-[#DCFCE7] px-2.5 py-0.5 text-xs font-semibold text-[#166534]">
                  Completed
                </Text>
              </View>
              <Text className="text-xs text-[#6B7280]">Queens, NY → Brooklyn, NY · $18.40</Text>
            </View>
            <View className="rounded-2xl border border-[#E5E7EB] bg-[#FAFAFA] p-4">
              <View className="mb-1 flex-row items-center justify-between">
                <Text className="text-sm font-bold text-[#111111]">Zest Reserve · JFK</Text>
                <Text className="rounded-full bg-[#DBEAFE] px-2.5 py-0.5 text-xs font-semibold text-[#1E40AF]">
                  Upcoming
                </Text>
              </View>
              <Text className="text-xs text-[#6B7280]">Tomorrow at 8:30 AM · Est. $42.00</Text>
            </View>
          </View>
        </View>
      )}

      {activeTab === 'chat' && (
        <View className="flex-1 px-5 pt-4">
          <Text className="mb-4 text-2xl font-bold text-[#111111]">Chat</Text>
          <View className="rounded-2xl border border-[#E5E7EB] bg-[#FAFAFA] p-4">
            <Text className="text-sm font-bold text-[#111111]">Zest Support</Text>
            <Text className="mt-1 text-sm text-[#6B7280]">
              Hi {firstName}! Need help with a ride or delivery? Message us anytime.
            </Text>
          </View>
        </View>
      )}

      {activeTab === 'profile' && (
        <View className="flex-1 justify-between px-5 pb-6 pt-4">
          <View className="gap-4">
            <Text className="text-2xl font-bold text-[#111111]">Profile</Text>
            <View className="flex-row items-center gap-3.5 rounded-2xl border border-[#E5E7EB] bg-[#FAFAFA] p-4">
              <View className="h-12 w-12 items-center justify-center rounded-full bg-[#111111]">
                <Text className="text-lg font-bold text-white">{initial}</Text>
              </View>
              <View className="flex-1">
                <Text className="text-base font-bold text-[#111111]">{user.fullName}</Text>
                <Text className="text-xs text-[#6B7280]">{user.email}</Text>
                <Text className="text-xs text-[#6B7280]">
                  {user.countryCode} {user.phone}
                </Text>
              </View>
            </View>
          </View>

          <Pressable
            onPress={onSignOut}
            className="flex-row items-center justify-center gap-2 rounded-2xl border border-[#FCA5A5] bg-[#FEF2F2] py-3.5">
            <LogOut size={18} color="#DC2626" />
            <Text className="text-sm font-bold text-[#DC2626]">Restart Onboarding</Text>
          </Pressable>
        </View>
      )}

      {/* Bottom Tab Bar */}
      <View className="flex-row border-t border-[#F3F4F6] bg-white px-2 pb-2 pt-2">
        {[
          { id: 'home' as const, label: 'Home', Icon: Home },
          { id: 'bookings' as const, label: 'Bookings', Icon: CalendarDays },
          { id: 'chat' as const, label: 'Chat', Icon: MessageCircle },
          { id: 'profile' as const, label: 'Profile', Icon: User },
        ].map(({ id, label, Icon }) => {
          const active = activeTab === id;
          return (
            <Pressable
              key={id}
              onPress={() => setActiveTab(id)}
              className="flex-1 items-center gap-1 py-1">
              <Icon
                size={21}
                color={active ? '#111111' : '#9CA3AF'}
                strokeWidth={active ? 2.4 : 1.8}
              />
              <Text
                className={`text-[11px] ${
                  active ? 'font-bold text-[#111111]' : 'font-medium text-[#9CA3AF]'
                }`}>
                {label}
              </Text>
            </Pressable>
          );
        })}
      </View>

      {/* Quick Ride Booking Modal */}
      <Modal
        visible={bookingModal !== null}
        animationType="slide"
        transparent
        onRequestClose={() => setBookingModal(null)}>
        <View className="flex-1 justify-end bg-black/40">
          <View className="rounded-t-3xl bg-white p-6">
            <View className="mb-4 flex-row items-center justify-between">
              <Text className="text-lg font-bold text-[#111111]">Request a Zest</Text>
              <Pressable
                onPress={() => setBookingModal(null)}
                className="h-8 w-8 items-center justify-center rounded-full bg-[#F3F4F6]">
                <X size={18} color="#111111" />
              </Pressable>
            </View>

            <View className="mb-4 flex-row items-center gap-3 rounded-2xl border border-[#E5E7EB] bg-[#F9FAFB] px-4 py-3">
              <MapPin size={18} color="#111111" />
              <TextInput
                value={destination}
                onChangeText={setDestination}
                placeholder="Enter destination"
                placeholderTextColor="#9CA3AF"
                className="flex-1 text-base text-[#111111]"
              />
            </View>

            {rideConfirmed ? (
              <View className="items-center gap-2 rounded-2xl bg-[#F0FDF4] p-4">
                <Text className="text-sm font-bold text-[#166534]">
                  Driver is on the way! (3 min)
                </Text>
                <Text className="text-xs text-[#15803D]">
                  Zest Standard · Toyota Camry · $16.50
                </Text>
              </View>
            ) : (
              <Pressable
                onPress={() => setRideConfirmed(true)}
                className="items-center rounded-2xl bg-[#111111] py-4">
                <Text className="text-base font-bold text-white">Confirm Zest Ride</Text>
              </Pressable>
            )}
          </View>
        </View>
      </Modal>
    </SafeAreaView>
  );
}
