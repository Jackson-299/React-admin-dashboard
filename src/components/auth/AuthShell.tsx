// src/components/auth/AuthShell.tsx
import type { ReactNode } from "react";
import Container from "react-bootstrap/Container";
import Row from "react-bootstrap/Row";
import Col from "react-bootstrap/Col";
import Card from "react-bootstrap/Card";
import Alert from "react-bootstrap/Alert";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faTriangleExclamation, faCircleCheck } from "@fortawesome/free-solid-svg-icons";
import bg from '../../assets/mountain.png'

// Free-to-use night mountain photo (Unsplash License) — swap this URL for
// your own brand photography whenever you have one.
const BG_IMAGE_URL = bg;

interface AuthShellProps {
  title: string;
  subtitle: string;
  children: ReactNode;
  footer?: ReactNode;
  errorMessage?: string | null;
  successMessage?: string | null;
}

/**
 * Shared visual frame for every auth screen: a real photographic left
 * panel with a dark gradient overlay for readability, and a white right
 * panel that hosts whatever form is passed in as children.
 * Built entirely with react-bootstrap layout + inline styles — no
 * separate .css file.
 */
export default function AuthShell({
  title,
  subtitle,
  children,
  footer,
  errorMessage,
  successMessage,
}: AuthShellProps) {
  return (
    <div
      className="d-flex align-items-center justify-content-center min-vh-100 p-3"
      style={{ background: "#f4f5f7" }}
    >
      <Container style={{ maxWidth: "860px" }}>
        <Card className="border-0 shadow-lg overflow-hidden rounded-4">
          <Row className="g-0">
            {/* Left: photographic panel */}
            <Col
              md={6}
              className="position-relative d-none d-md-block"
              style={{
                minHeight: "560px",
                backgroundImage: `linear-gradient(200deg, rgba(20,28,43,0.35) 0%, rgba(15,21,36,0.75) 65%, rgba(10,14,24,0.9) 100%), url(${BG_IMAGE_URL})`,
                backgroundSize: "cover",
                backgroundPosition: "center",
              }}
            />

            {/* Right: form panel */}
            <Col md={6} className="d-flex flex-column justify-content-center p-4 p-md-5 bg-white">
              <h1 className="fs-4 fw-bold text-dark text-center mb-1">{title}</h1>
              <p className="text-secondary small text-center mb-4">{subtitle}</p>

              {errorMessage && (
                <Alert variant="danger" className="d-flex align-items-start gap-2 py-2 small">
                  <FontAwesomeIcon icon={faTriangleExclamation} className="mt-1" />
                  <span>{errorMessage}</span>
                </Alert>
              )}

              {successMessage && (
                <Alert variant="success" className="d-flex align-items-start gap-2 py-2 small">
                  <FontAwesomeIcon icon={faCircleCheck} className="mt-1" />
                  <span>{successMessage}</span>
                </Alert>
              )}

              {children}

              {footer}
            </Col>
          </Row>
        </Card>
      </Container>
    </div>
  );
}