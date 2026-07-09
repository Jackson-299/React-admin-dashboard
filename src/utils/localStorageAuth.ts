// src/utils/localStorageAuth.ts
import type { StoredUser } from "../types/auth.types";

const USERS_KEY = "admin_panel_users";
const SESSION_KEY = "admin_panel_session";
const PENDING_SIGNUP_KEY = "admin_panel_pending_signup";

/** Read all registered users from localStorage. */
function getAllUsers(): StoredUser[] {
  const raw = localStorage.getItem(USERS_KEY);
  if (!raw) return [];
  try {
    return JSON.parse(raw) as StoredUser[];
  } catch {
    return [];
  }
}

function saveAllUsers(users: StoredUser[]): void {
  localStorage.setItem(USERS_KEY, JSON.stringify(users));
}

/**
 * Registers a new user. Throws a human-readable error if the email
 * is already taken, so the Formik form can surface it inline.
 */
export function registerUser(email: string, password: string): StoredUser {
  const users = getAllUsers();
  const normalizedEmail = email.trim().toLowerCase();

  const alreadyExists = users.some(
    (u) => u.email.toLowerCase() === normalizedEmail
  );
  if (alreadyExists) {
    throw new Error("An account with this email already exists.");
  }

  const newUser: StoredUser = {
    email: normalizedEmail,
    password,
    createdAt: new Date().toISOString(),
  };

  users.push(newUser);
  saveAllUsers(users);

  return newUser;
}

/**
 * Validates credentials against what's stored. Throws if no match.
 */
export function loginUser(email: string, password: string): StoredUser {
  const users = getAllUsers();
  const normalizedEmail = email.trim().toLowerCase();

  const match = users.find(
    (u) => u.email.toLowerCase() === normalizedEmail && u.password === password
  );

  if (!match) {
    throw new Error("Invalid email or password.");
  }

  return match;
}

/** Checks whether an email is already registered (used by Yup async checks if needed). */
export function emailExists(email: string): boolean {
  const users = getAllUsers();
  return users.some((u) => u.email.toLowerCase() === email.trim().toLowerCase());
}

/**
 * Holds the email that just went through Signup, so the OTP page
 * knows which account it's "verifying" without a real backend.
 */
export function setPendingSignupEmail(email: string): void {
  sessionStorage.setItem(PENDING_SIGNUP_KEY, email);
}

export function getPendingSignupEmail(): string | null {
  return sessionStorage.getItem(PENDING_SIGNUP_KEY);
}

export function clearPendingSignupEmail(): void {
  sessionStorage.removeItem(PENDING_SIGNUP_KEY);
}

/** Marks a lightweight "logged in" session after OTP / Signin succeeds. */
export function setSession(email: string): void {
  localStorage.setItem(SESSION_KEY, JSON.stringify({ email, loggedInAt: Date.now() }));
}

export function clearSession(): void {
  localStorage.removeItem(SESSION_KEY);
}

export function getSession(): { email: string; loggedInAt: number } | null {
  const raw = localStorage.getItem(SESSION_KEY);
  if (!raw) return null;
  try {
    return JSON.parse(raw);
  } catch {
    return null;
  }
}