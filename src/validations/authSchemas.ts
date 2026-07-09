// src/validations/authSchemas.ts
import * as Yup from "yup";

export const signupSchema = Yup.object({
  email: Yup.string()
    .trim()
    .email("Enter a valid email address")
    .required("Email is required"),
  password: Yup.string()
    .min(6, "Password must be at least 6 characters")
    .matches(/[A-Z]/, "Include at least one uppercase letter")
    .matches(/[0-9]/, "Include at least one number")
    .required("Password is required"),
  confirmPassword: Yup.string()
    .oneOf([Yup.ref("password")], "Passwords do not match")
    .required("Please confirm your password"),
});

export const signinSchema = Yup.object({
  email: Yup.string()
    .trim()
    .email("Enter a valid email address")
    .required("Email is required"),
  password: Yup.string().required("Password is required"),
});

// Each OTP box holds a single digit; empty boxes fail validation.
export const otpSchema = Yup.object({
  otp: Yup.array()
    .of(Yup.string().matches(/^[0-9]$/, "Digits only").required())
    .length(6, "Enter all 6 digits"),
});