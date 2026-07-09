// src/components/ui/FormInput.tsx
import { useState } from "react";
import type { InputHTMLAttributes } from "react"
import { useField } from "formik";
import Form from "react-bootstrap/Form";
import InputGroup from "react-bootstrap/InputGroup";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faEye, faEyeSlash } from "@fortawesome/free-solid-svg-icons";
import type { IconDefinition } from "@fortawesome/free-solid-svg-icons"

interface FormInputProps extends Omit<InputHTMLAttributes<HTMLInputElement>, "name" | "size"> {
  name: string;
  label: string;
  icon?: IconDefinition;
  /** Renders an eye-toggle and swaps type between "password" / "text". */
  isPassword?: boolean;
}

/**
 * Self-contained Formik field built entirely from react-bootstrap:
 * label, icon addon, input, optional password visibility toggle, and
 * inline validation error. Reused by Signup, Signin, and any future form.
 */
export default function FormInput({
  name,
  label,
  icon,
  isPassword = false,
  type = "text",
  placeholder,
  ...rest
}: FormInputProps) {
  const [field, meta] = useField(name);
  const [visible, setVisible] = useState(false);

  const showError = Boolean(meta.touched && meta.error);
  const resolvedType = isPassword ? (visible ? "text" : "password") : type;

  return (
    <Form.Group className="mb-3" controlId={name}>
      <Form.Label className="text-uppercase small fw-bold text-dark" style={{ fontSize: "11px", letterSpacing: "0.04em" }}>
        {label}
      </Form.Label>
      <InputGroup hasValidation>
        {icon && (
          <InputGroup.Text className="bg-light border-end-0 text-secondary">
            <FontAwesomeIcon icon={icon} />
          </InputGroup.Text>
        )}
        <Form.Control
          type={resolvedType}
          placeholder={placeholder}
          isInvalid={showError}
          className={icon ? "border-start-0 ps-1" : ""}
          {...field}
          {...rest}
        />
        {isPassword && (
          <InputGroup.Text
            role="button"
            className="bg-light text-secondary"
            onClick={() => setVisible((v) => !v)}
            aria-label={visible ? "Hide password" : "Show password"}
          >
            <FontAwesomeIcon icon={visible ? faEyeSlash : faEye} />
          </InputGroup.Text>
        )}
        {showError && (
          <Form.Control.Feedback type="invalid" className="d-block">
            {meta.error}
          </Form.Control.Feedback>
        )}
      </InputGroup>
    </Form.Group>
  );
}