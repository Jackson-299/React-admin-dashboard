// src/types/auth.types.ts

export interface SignupFormValues {
  email: string;
  password: string;
  confirmPassword: string;
}

export interface SigninFormValues {
  email: string;
  password: string;
}

export interface OtpFormValues {
  otp: string[];
}

// Shape of a record we persist in localStorage.
// NOTE: storing raw passwords in localStorage is only acceptable here
// because this is a front-end-only dummy auth flow with no real backend.
export interface StoredUser {
  email: string;
  password: string;
  createdAt: string;
}