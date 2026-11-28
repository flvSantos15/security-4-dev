const { browserSupportsWebAuthn, startAuthentication } = SimpleWebAuthnBrowser

async function login() {
  const resp = await fetch('/generate-authentication-options')
  const optionsJSON = await resp.json()

  const asseResp = await startAuthentication({ optionsJSON })
  const verificationResp = await fetch('/verify-authentication', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json'
    },
    body: JSON.stringify(asseResp)
  })
}

if (browserSupportsWebAuthn()) {
  login()
}