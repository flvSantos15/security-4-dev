const express = require('express')
const Database = require('better-sqlite3')
const crypto = require('crypto')

const app = express()
const db = new Database('database.sqlite')

function sleep(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms))
}

function getUser(email) {
  return db.prepare('SELECT * FROM user WHERE email = ?').get(email)
}

function setUserToken(email) {
  const token = crypto.randomBytes(32).toString('base64url');
  const time = Date.now()
  db.prepare('UPDATE user SET reset_token = ?, reset_time = ? WHERE email = ?').run(token, time, email)
  return token;
}

async function sendEmail(email, token, host) {
  const url = `http://${host}/new_password/${token}`
  console.log(`Para cadastrar uma nova senha, clique no link: ${url}\n`)
  const delay = 500 * Math.random() * 500
  await sleep(delay)
  return true
}

app.get('/reset_password/:email', async (req, res) => {
  const start = Date.now()
  const { email } = req.params
  const user = getUser(email)
  if (user) {
    const token = setUserToken(email)
    await sendMail(email, token, '127.0.0.1:8000')
  }
  const elapsed = Date.now() - start

  if (elapsed < 1500) {
    await sleep(1500 - elapsed)
  }
  res.status(200).send('Password reset email sent')
})

const PORT = 8000;
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`)
})


// O processo de troca de senha nao deve permitir o user enumarate
// imagine que um site teve os usuarios com email vazada.
// Se o atacante sabe que o email existe no meu banco, ele ja tem parte do acesso.
// Nesse caso eu sempre digo queo link de troca de senha foi enviado, existindo ou nao no banco.
// Preciso que o metodo de troca vai levar um tempo consistente


// Tela de troca de senha
// Implemente rate limit por IP
// O usuario deve confirmar a senha digitando duas vezes.
// Garanta que as politicas de forca de senha sejam consistentes com o processo de cadastro
// Se o usuario tem MFA ativado, peca o MFA antes de trocar a senha.

// Ao trocar a senha
// Envie ao usuario um aviso por email de que a senha foi trocada (nao envie a senha)
// Invalide todas as sessoes ativvas ao trocar a senha
// Envie o usuario para a tela de login, nao o autentique automaticamente.