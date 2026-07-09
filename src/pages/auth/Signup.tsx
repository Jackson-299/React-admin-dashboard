// src/pages/auth/Signup.tsx
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Formik, Form } from "formik";
import type { FormikHelpers } from "formik"
import { faEnvelope, faLock } from "@fortawesome/free-solid-svg-icons";

import AuthShell from "../../components/auth/AuthShell";
import FormInput from "../../components/ui/Forminput";
import Button from "../../components/ui/Button";
import { signupSchema } from "../../validations/authSchemas";
import type { SignupFormValues } from "../../types/auth.types";
import { registerUser, setPendingSignupEmail } from "../../utils/localStorageAuth";

const initialValues: SignupFormValues = {
  email: "",
  password: "",
  confirmPassword: "",
};

export default function Signup() {
  const navigate = useNavigate();
  const [formError, setFormError] = useState<string | null>(null);

  const handleSubmit = (
    values: SignupFormValues,
    { setSubmitting }: FormikHelpers<SignupFormValues>
  ) => {
    setFormError(null);
    try {
      registerUser(values.email, values.password);
      setPendingSignupEmail(values.email.trim().toLowerCase());
      navigate("/verify-email");
    } catch (err) {
      setFormError(err instanceof Error ? err.message : "Something went wrong.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <AuthShell
      title="Register to Admin Panel"
      subtitle="Enter your email id and password below"
      errorMessage={formError}
      footer={
        <p className="text-center small text-secondary mt-3 mb-0">
          Already have an account?{" "}
          <Link to="/login" className="fw-bold text-dark text-decoration-none">
            Login
          </Link>
        </p>
      }
    >
      <Formik
        initialValues={initialValues}
        validationSchema={signupSchema}
        onSubmit={handleSubmit}
      >
        {({ isSubmitting }) => (
          <Form noValidate>
            <FormInput name="email" label="Email id" icon={faEnvelope} placeholder="Enter your email id" />
            <FormInput
              name="password"
              label="Password"
              icon={faLock}
              isPassword
              placeholder="Enter your password"
            />
            <FormInput
              name="confirmPassword"
              label="Confirm password"
              icon={faLock}
              isPassword
              placeholder="Enter your confirm password"
            />
            <Button type="submit" isLoading={isSubmitting}>
              Register
            </Button>
          </Form>
        )}
      </Formik>
    </AuthShell>
  );
}