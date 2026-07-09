// src/components/ui/OtpInput.tsx
import { useRef } from "react";
import type { ChangeEvent, ClipboardEvent, KeyboardEvent } from "react"
import { useField, useFormikContext } from "formik";
import Form from "react-bootstrap/Form";

interface OtpInputProps {
  name: string;
  length?: number;
}

/**
 * Renders `length` individual boxes backed by a single Formik field
 * (an array of single-digit strings). Handles auto-advance on type,
 * backspace-to-previous, and paste-to-fill. Built from react-bootstrap
 * Form.Control, no custom CSS.
 */
export default function OtpInput({ name, length = 6 }: OtpInputProps) {
  const [field, meta] = useField<string[]>(name);
  const { setFieldValue } = useFormikContext();
  const inputsRef = useRef<Array<HTMLInputElement | null>>([]);

  const values = field.value?.length === length ? field.value : Array(length).fill("");
  const showError = Boolean(meta.touched && meta.error);

  const updateDigit = (index: number, digit: string) => {
    const next = [...values];
    next[index] = digit;
    setFieldValue(name, next);
  };

  const handleChange = (index: number) => (e: ChangeEvent<HTMLInputElement>) => {
    const digit = e.target.value.replace(/[^0-9]/g, "").slice(-1);
    updateDigit(index, digit);
    if (digit && index < length - 1) {
      inputsRef.current[index + 1]?.focus();
    }
  };

  const handleKeyDown = (index: number) => (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Backspace" && !values[index] && index > 0) {
      inputsRef.current[index - 1]?.focus();
    }
  };

  const handlePaste = (e: ClipboardEvent<HTMLInputElement>) => {
    e.preventDefault();
    const pasted = e.clipboardData.getData("text").replace(/[^0-9]/g, "").slice(0, length);
    if (!pasted) return;
    const next = Array(length).fill("");
    pasted.split("").forEach((d, i) => (next[i] = d));
    setFieldValue(name, next);
    const lastFilled = Math.min(pasted.length, length) - 1;
    inputsRef.current[lastFilled]?.focus();
  };

  return (
    <div>
      <div className="d-flex gap-2 justify-content-center mb-2">
        {values.map((digit, i) => (
          <Form.Control
            key={i}
            ref={(el: HTMLInputElement | null) => {inputsRef.current[i] = el}}
            type="text"
            inputMode="numeric"
            maxLength={1}
            value={digit}
            onChange={handleChange(i)}
            onKeyDown={handleKeyDown(i)}
            onPaste={handlePaste}
            isInvalid={showError}
            className="text-center fw-bold fs-5"
            style={{ width: "46px", height: "52px" }}
            aria-label={`Digit ${i + 1}`}
          />
        ))}
      </div>
      {showError && (
        <div className="text-danger small text-center mb-3">{meta.error as string}</div>
      )}
    </div>
  );
}