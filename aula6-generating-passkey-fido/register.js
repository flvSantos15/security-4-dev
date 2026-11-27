const { browserSupportsWebAuthn, startRegistration } = SimpleWebAuthnBroswer;

const btn = document.querySelector('button')

if (browserSupportsWebAuthn()) {
  btn.style.display = 'block';
}

async function registrar() {
  const resp = await fetch('/generate-registration-options')
  const optionsJSON = await resp.json()

  const attResp = await startRegistration({ optionsJSON })


}