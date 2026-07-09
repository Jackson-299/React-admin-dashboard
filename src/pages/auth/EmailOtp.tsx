// src/pages/auth/EmailOtp.tsx
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { Formik, Form } from "formik";
import type {FormikHelpers} from "formik"

import AuthShell from "../../components/auth/AuthShell";
import OtpInput from "../../components/ui/Otpinput";
import Button from "../../components/ui/Button";
import { otpSchema } from "../../validations/authSchemas";
import type { OtpFormValues } from "../../types/auth.types";
import { getPendingSignupEmail, clearPendingSignupEmail } from "../../utils/localStorageAuth";

const initialValues: OtpFormValues = {
  otp: ["", "", "", "", "", ""],
};

export default function EmailOtp() {
  const navigate = useNavigate();
  const [email, setEmail] = useState<string | null>(null);

  useEffect(() => {
    const pending = getPendingSignupEmail();
    setEmail(pending);
    // No pending signup to verify (e.g. page opened directly) — send back.
    if (!pending) {
      navigate("/register", { replace: true });
    }
  }, [navigate]);

  const handleSubmit = (
    _values: OtpFormValues,
    { setSubmitting }: FormikHelpers<OtpFormValues>
  ) => {
    // Dummy verification: any 6 digits are accepted, per project spec.
    // This only confirms the email — it does NOT log the user in.
    // Actual login still requires entering credentials on the Signin page.
    clearPendingSignupEmail();
    setSubmitting(false);
    navigate("/login");
  };

  return (
    <AuthShell
      title="Verify your email"
      subtitle={
        email
          ? `Enter the OTP sent to ${email}`
          : "Enter the OTP from your registered email id"
      }
    >
      <Formik initialValues={initialValues} validationSchema={otpSchema} onSubmit={handleSubmit}>
        {({ isSubmitting }) => (
          <Form noValidate>
            <OtpInput name="otp" length={6} />
            <Button type="submit" isLoading={isSubmitting}>
              Proceed
            </Button>
          </Form>
        )}
      </Formik>
    </AuthShell>
  );
}