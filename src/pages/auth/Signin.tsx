// src/pages/auth/Signin.tsx
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Formik, Form } from "formik";
import type { FormikHelpers } from "formik"
import { faEnvelope, faLock } from "@fortawesome/free-solid-svg-icons";

import AuthShell from "../../components/auth/AuthShell";
import FormInput from "../../components/ui/Forminput";
import Button from "../../components/ui/Button";
import { signinSchema } from "../../validations/authSchemas";
import type { SigninFormValues } from "../../types/auth.types";
import { loginUser, setSession } from "../../utils/localStorageAuth";

const initialValues: SigninFormValues = {
  email: "",
  password: "",
};

export default function Signin() {
  const navigate = useNavigate();
  const [formError, setFormError] = useState<string | null>(null);

  const handleSubmit = (
    values: SigninFormValues,
    { setSubmitting }: FormikHelpers<SigninFormValues>
  ) => {
    setFormError(null);
    try {
      const user = loginUser(values.email, values.password);
      setSession(user.email);
      navigate("/dashboard");
    } catch (err) {
      setFormError(err instanceof Error ? err.message : "Something went wrong.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <AuthShell
      title="Log In to Admin Panel"
      subtitle="Enter your email id and password below"
      errorMessage={formError}
      footer={
        <p className="text-center small text-secondary mt-3 mb-0">
          Don't have an account?{" "}
          <Link to="/register" className="fw-bold text-dark text-decoration-none">
            Register
          </Link>
        </p>
      }
    >
      <Formik
        initialValues={initialValues}
        validationSchema={signinSchema}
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
            <Button type="submit" isLoading={isSubmitting}>
              Log In
            </Button>
          </Form>
        )}
      </Formik>
    </AuthShell>
  );
}