import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export interface BookingAddress {
  address: string;
  city: string;
  postalCode: string;
  additionalInfo?: string;
}

export interface BookingService {
  id: string;
  name: string;
  price: number;
  description: string;
  popular?: boolean;
  features?: string[];
}

export interface BookingSchedule {
  frequency: 'one-time' | 'weekly' | 'bi-weekly' | 'monthly';
  dayOfWeek?: string;
  dayOfMonth?: number;
}

export interface BookingDuration {
  hours: number;
  estimatedTime?: string;
}

export interface BookingOptions {
  windowCleaning: boolean;
  ironing: boolean;
  deepCleaning: boolean;
  ecoFriendly: boolean;
  householdProducts: boolean;
}

export interface BookingAnimals {
  hasPets: boolean;
  petTypes: string[];
  petCount: number;
}

export interface BookingSession {
  date: string;
  time: string;
  timeSlot: string;
}

export interface BookingUser {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  signupOption: 'email' | 'google' | 'facebook' | 'account';
  password?: string;
}

export interface BookingState {
  // Current step
  currentStep: number;
  totalSteps: number;
  
  // Booking data
  address: BookingAddress | null;
  service: BookingService | null;
  schedule: BookingSchedule | null;
  duration: BookingDuration | null;
  options: BookingOptions;
  animals: BookingAnimals;
  session: BookingSession | null;
  user: BookingUser | null;
  
  // Cart/Summary
  cartTotal: number;
  taxCredit: number;
  finalTotal: number;
  
  // Actions
  setCurrentStep: (step: number) => void;
  nextStep: () => void;
  previousStep: () => void;
  setAddress: (address: BookingAddress) => void;
  setService: (service: BookingService) => void;
  setSchedule: (schedule: BookingSchedule) => void;
  setDuration: (duration: BookingDuration) => void;
  setOptions: (options: BookingOptions) => void;
  setAnimals: (animals: BookingAnimals) => void;
  setSession: (session: BookingSession) => void;
  setUser: (user: BookingUser) => void;
  updateCartTotal: () => void;
  resetBooking: () => void;
}

const initialOptions: BookingOptions = {
  windowCleaning: false,
  ironing: false,
  deepCleaning: false,
  ecoFriendly: false,
  householdProducts: false,
};

const initialAnimals: BookingAnimals = {
  hasPets: false,
  petTypes: [],
  petCount: 0,
};

export const useBookingStore = create<BookingState>()(
  persist(
    (set, get) => ({
      // Initial state
      currentStep: 1,
      totalSteps: 11,
      address: null,
      service: null,
      schedule: null,
      duration: null,
      options: initialOptions,
      animals: initialAnimals,
      session: null,
      user: null,
      cartTotal: 0,
      taxCredit: 0,
      finalTotal: 0,

      // Actions
      setCurrentStep: (step: number) => set({ currentStep: step }),
      
      nextStep: () => {
        const { currentStep, totalSteps } = get();
        if (currentStep < totalSteps) {
          set({ currentStep: currentStep + 1 });
        }
      },
      
      previousStep: () => {
        const { currentStep } = get();
        if (currentStep > 1) {
          set({ currentStep: currentStep - 1 });
        }
      },

      setAddress: (address: BookingAddress) => set({ address }),
      setService: (service: BookingService) => set({ service }),
      setSchedule: (schedule: BookingSchedule) => set({ schedule }),
      setDuration: (duration: BookingDuration) => set({ duration }),
      setOptions: (options: BookingOptions) => set({ options }),
      setAnimals: (animals: BookingAnimals) => set({ animals }),
      setSession: (session: BookingSession) => set({ session }),
      setUser: (user: BookingUser) => set({ user }),

      updateCartTotal: () => {
        const { service, duration, options } = get();
        if (!service || !duration) return;

        let total = service.price * duration.hours;
        
        // Add option costs
        if (options.windowCleaning) total += 5; // €5 extra
        if (options.ironing) total += 3; // €3 extra
        if (options.deepCleaning) total += 10; // €10 extra
        if (options.ecoFriendly) total += 2; // €2 extra

        const taxCredit = total * 0.5; // 50% tax credit
        const finalTotal = total - taxCredit;

        set({
          cartTotal: total,
          taxCredit,
          finalTotal,
        });
      },

      resetBooking: () => set({
        currentStep: 1,
        address: null,
        service: null,
        schedule: null,
        duration: null,
        options: initialOptions,
        animals: initialAnimals,
        session: null,
        user: null,
        cartTotal: 0,
        taxCredit: 0,
        finalTotal: 0,
      }),
    }),
    {
      name: 'booking-storage',
      partialize: (state) => ({
        address: state.address,
        service: state.service,
        schedule: state.schedule,
        duration: state.duration,
        options: state.options,
        animals: state.animals,
        session: state.session,
        user: state.user,
      }),
    }
  )
);
