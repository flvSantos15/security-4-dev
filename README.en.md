# Security for Developers

[Português](README.md) · [English](README.en.md)

A Python and JavaScript learning portfolio with three exercises from the **Segurança para Devs** (Security for Developers) course, covering TOTP setup, passkey registration and authentication, and password recovery.

Vulnerabilities can compromise data, users, and operations even when software meets its functional requirements. The course covers authentication, authorization, attack prevention, sensitive data protection, secrets management, attack surface analysis, threat modeling, and infrastructure security. The exercises below focus on authentication and account recovery.

## What you can review in the code

| Exercise | What the code demonstrates | Where to look |
| --- | --- | --- |
| **Lesson 5 · TOTP setup** | Builds a provisioning URI for time-based one-time passwords (TOTP) with PyOTP and renders it as a QR code in the terminal with Segno. | [Python script](aula5-python-implementing-otp/otp.py) · [Dependencies](aula5-python-implementing-otp/requirements.txt) |
| **Lesson 6 · Passkey registration and authentication** | Flask generates options for both flows. In the browser, SimpleWebAuthn invokes the authenticator and sends its response to the server. Registration requests user verification, and authentication uses the credential's public key as an input for signature verification. | [Flask server](aula6-generating-passkey-fido/app.py) · [Registration](aula6-generating-passkey-fido/register.js) · [Sign-in](aula6-generating-passkey-fido/login.js) |
| **Lesson 7 · Consistent password recovery responses** | The Node.js example uses Express and SQLite to look up accounts and store reset tokens generated with Node.js's cryptography API. The route is designed to return the same message and enforce a minimum response time to reduce account disclosure. | [Express application](aula7-consistent-response/app.js) |

For anyone sourcing or evaluating technical talent, these exercises can start a conversation about frontend and backend integration, authentication libraries, and security decisions. Two topics to explore are how to protect the TOTP shared secret and how to store the public key during registration and use it to verify a signature during a later sign-in.

## Run the TOTP example

With Python 3 installed, run these commands from the repository root:

```bash
cd aula5-python-implementing-otp
python3 -m venv .venv
source .venv/bin/activate
python -m pip install -r requirements.txt
python otp.py
```

The script displays a QR code in the terminal so you can add the sample account to an authenticator app. The exercise covers account setup. Code verification is outside the implemented flow. The hardcoded secret is public demonstration data.

## Passkey example status

The exercise includes Flask routes and browser scripts for registration and sign-in. Registration requests a new credential. During sign-in, the authenticator uses an existing credential to sign a response to a challenge, and the server attempts to verify it with the corresponding public key.

Running the example end to end still requires the HTML templates, a correction to the challenge parameter name in registration verification, and an HTTP method that matches between the sign-in script and the verification route. The example uses fixed challenges and a placeholder public key. Per-attempt challenges, storage for the credential and signature counter, and session creation after authentication are still pending.

## Password recovery example status

The exercise covers the recovery request. Email delivery is simulated in the terminal, and setting a new password is still pending. The call to the email function uses a different name from its declaration, and the 1.5-second minimum does not guarantee equivalent response times when processing takes longer. The repository also lacks a database schema and dependency manifest for this lesson.

The code comments outline next steps for the password change flow: rate limiting by IP, confirming the new password, applying the same password policy as registration, and requiring MFA when enabled.
