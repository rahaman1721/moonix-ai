# MOONIX AI — Security Policy

## Responsible Usage

MOONIX AI is a security testing platform. It must only be used on:

1. Applications you own
2. Applications you have explicit written authorization to test
3. The built-in Demo Arena (intentionally vulnerable test application)

**Unauthorized security testing is illegal. MOONIX AI enforces authorization verification before any active testing.**

## Security Architecture

### Authorization Controls
- Ownership verification required before active testing
- Three execution modes:
  - **Demo Arena** — Safe, isolated, intentionally vulnerable app
  - **Authorized Active Test** — Full penetration testing with verified authorization
  - **Passive Production Watch** — Non-intrusive monitoring only

### Data Protection
- All test data encrypted at rest
- Session tokens use secure HTTP-only cookies
- API keys stored server-side only
- No customer data sent to external services without authorization

### Agent Safety
- All Red Team probes use non-destructive test methods
- Safe proof-of-concept checks only (no actual exploitation)
- Controlled test inputs with rollback capability
- Rate limiting on all security probes

## Reporting Vulnerabilities

If you discover a security vulnerability in MOONIX AI itself, please report it responsibly:

- Email: security@moonix.ai (placeholder)
- Do not publicly disclose until a fix is available

## Dependencies

All third-party dependencies are regularly scanned for known vulnerabilities using:
- npm audit (frontend)
- pip-audit (backend)
- Trivy (containers)
