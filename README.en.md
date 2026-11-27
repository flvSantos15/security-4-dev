# Security for Developers

[Português](README.md) · [English](README.en.md)

A learning portfolio with Python and JavaScript authentication examples. This repository contains two exercises from the **Segurança para Devs** (Security for Developers) course. They cover setting up an account for time-based one-time passwords and tracing the passkey registration flow between browser and server.

Vulnerabilities can compromise data, users, and operations even when software meets its functional requirements. The course covers authentication, authorization, attack prevention, sensitive data protection, secrets management, attack surface analysis, threat modeling, and infrastructure security. The exercises below focus on authentication.

## What you can review in the code

| Exercise | What the code demonstrates | Where to look |
| --- | --- | --- |
| **Lesson 5 · TOTP setup** | Builds a provisioning URI for time-based one-time passwords (TOTP) with PyOTP and renders it as a QR code in the terminal with Segno. | [Python script](aula5-python-implementing-otp/otp.py) · [Dependencies](aula5-python-implementing-otp/requirements.txt) |
| **Lesson 6 · Passkey registration with WebAuthn** | Outlines a flow in which Flask generates registration options, JavaScript invokes the authenticator through SimpleWebAuthn, and the browser sends the response to the server. The server is designed to check the origin, relying party ID (RP ID), challenge, and user verification. | [Flask server](aula6-generating-passkey-fido/app.py) · [Browser code](aula6-generating-passkey-fido/register.js) |

For anyone sourcing or evaluating technical talent, these exercises can start a conversation about frontend and backend integration, authentication libraries, and security decisions. Two topics to explore are how to protect the TOTP shared secret and how to bind a WebAuthn challenge to a specific registration attempt.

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

Passkey registration is in progress. The checked-in code still needs HTML templates, fixes to the browser-server integration, and a fresh challenge for each registration attempt. Credential storage and passkey sign-in are also pending. The source shows how the registration flow is structured while the end-to-end example is incomplete.
