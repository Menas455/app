export type UserRole = 'rider' | 'driver';

export type AppScreen =
  | 'splash'
  | 'welcome'
  | 'signup'
  | 'verify'
  | 'welcome-transition'
  | 'home';

export type HomeTab = 'home' | 'bookings' | 'chat' | 'profile';

export interface UserData {
  fullName: string;
  email: string;
  countryCode: string;
  phone: string;
  role: UserRole;
}
