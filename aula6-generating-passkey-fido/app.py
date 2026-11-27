from flask import Flask, render_template
from webauthn import (
  generate_registration_options,
  options_to_json
)

app = Flask(__name__)

@app.route('/')
def home():
  return render_template('index.html')

@app.route('/register')
def register():
  return render_template('register.html')

@app.route('/login')
def login():
  return render_template('login.html')


@app.route('/generate-registration-options')
def registration_options():
  options = generate_registration_options(
    rp_id='localhost',
    rp_name='Dev Seguro',
    user_id=b'1',
    user_name='test@email.com.br',
    challenge=b'some_random_callenge'
  )

  return options_to_json(options)