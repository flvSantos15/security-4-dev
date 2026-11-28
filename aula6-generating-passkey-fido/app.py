from flask import Flask, render_template, request
from webauthn import (
  generate_registration_options,
  verify_registration_response,
  generate_authentication_options,
  verify_authentication_response,
  options_to_json
)
from webauthn.helpers.structs import (
  AuthenticatorSelectionCriteria,
  UserVerificationRequirement,
)

credential_id=b'algum_dado'
credential_public_key=b'outro_dado'

app = Flask(__name__)

@app.route('/')
def home():
  return render_template('index.html')

@app.route('/register')
def register():
  return render_template('register.html')

@app.route('/generate-registration-options')
def registration_options():
  options = generate_registration_options(
    rp_id='localhost',
    rp_name='Dev Seguro',
    user_id=b'1',
    user_name='test@email.com.br',
    challenge=b'some_random_callenge',
    authenticator_selection=AuthenticatorSelectionCriteria(
      user_verification=UserVerificationRequirement.REQUIRED
    )
  )

  return options_to_json(options)

@app.route('/verify-registration', methods=['POST'])
def verify_registration():
  data = request.get_json()
  try:
    registration_verification = verify_registration_response(
      credential=data,
      expected_challennge=b'some_random_challenge',
      expected_rp_id='localhost',
      expected_origin='http://localhost:5000',
      require_user_verification=True,
    )
    return { 'status': 'ok', 'message': 'Registration successfel' }
  except Exception as e:
    return { 'status': 'failed', 'message': str(e) }, 400


@app.route('/login')
def login():
  return render_template('login.html')

@app.route('/generate-authentication-options')
def authentication_options():
  options = generate_authentication_options(
    rp_id='localhost',
    challenge=b'some_other_challenge',
  )

  return options_to_json(options)

@app.route('/verify-authentication')
def verify_authentication():
  data = request.get_json()
  try:
    verify_authentication_response(
      credential=data,
      expected_challenge=b'some_other_challenge',
      expected_rp_id='localhost',
      expected_origin='http://localhost:5000',
      credential_public_key=credential_public_key,
      credential_current_sign_count=0
    )
    return {'status': 'ok', 'message': 'Authentication successful'}
  except Exception as e:
    return {'status': 'failed', 'message': str(e)}, 400
  