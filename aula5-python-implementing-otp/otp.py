import pyotp
import segno

secret = '3MVZ2O6KNGTO4U57HKSLLS3GHP6MUZUE'

totp = pyotp.TOTP(secret)

uri = totp.provisioning_uri('test@email.com.br', issuer_name='DevSeguro')

qrcode = segno.make_qr(uri)
qrcode.terminal()


