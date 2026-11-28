const { browserSupportsWebAuthn, startRegistration } = SimpleWebAuthnBrowser;

const btn = document.querySelector('button')

if (browserSupportsWebAuthn()) {
  btn.style.display = 'block';
}

async function registrar() {
  const resp = await fetch('/generate-registration-options')
  const optionsJSON = await resp.json()

  const attResp = await startRegistration({ optionsJSON })

  // console.log('attResp', attResp)
  const verificationResp = await fetch('/verify-registration', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json'
    },
    body: JSON.stringify(attResp)
  })
  // console.log('verificationResp', verificationResp)
}