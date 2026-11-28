# Segurança para Devs

[Português](README.md) · [English](README.en.md)

Portfólio de estudos com exemplos em Python e JavaScript sobre autenticação. O repositório reúne dois exercícios do curso **Segurança para Devs**, com foco em preparar uma conta para usar códigos temporários e em entender os fluxos de cadastro e autenticação com passkeys entre navegador e servidor.

O curso parte de um problema prático: vulnerabilidades podem comprometer dados, usuários e operações mesmo quando o software atende aos requisitos funcionais. A formação aborda autenticação, autorização, prevenção de ataques, proteção de dados sensíveis, gestão de segredos, análise de superfície de ataque, modelagem de ameaças e segurança em infraestrutura. Os exemplos abaixo mostram o recorte de autenticação disponível neste repositório.

## O que você pode avaliar no código

| Exercício | O que o código demonstra | Onde revisar |
| --- | --- | --- |
| **Aula 5 · Configuração de TOTP** | Uso de PyOTP para montar uma URI de configuração de senha de uso único baseada em tempo (TOTP) e de Segno para exibi-la como QR code no terminal. | [Script Python](aula5-python-implementing-otp/otp.py) · [Dependências](aula5-python-implementing-otp/requirements.txt) |
| **Aula 6 · Cadastro e autenticação com passkeys** | O Flask gera opções para os dois fluxos. No navegador, o SimpleWebAuthn aciona o autenticador e envia a resposta ao servidor. O cadastro prevê a verificação do usuário, e a autenticação usa a chave pública da credencial como entrada para verificar a assinatura. | [Servidor Flask](aula6-generating-passkey-fido/app.py) · [Cadastro](aula6-generating-passkey-fido/register.js) · [Login](aula6-generating-passkey-fido/login.js) |

Para quem atua na busca ou avaliação de talentos, esses exemplos servem de ponto de partida para uma conversa sobre integração entre frontend e backend, uso de bibliotecas de autenticação e decisões de segurança. Dois pontos para explorar são como proteger o segredo compartilhado no TOTP e como guardar a chave pública no cadastro para verificar a assinatura em um login posterior.

## Como executar o exemplo de TOTP

Com Python 3 instalado, execute a partir da raiz do repositório:

```bash
cd aula5-python-implementing-otp
python3 -m venv .venv
source .venv/bin/activate
python -m pip install -r requirements.txt
python otp.py
```

O script exibe no terminal um QR code para adicionar a conta de exemplo a um aplicativo autenticador. O exercício demonstra a configuração da conta. A validação de códigos fica fora do fluxo implementado. O segredo fixo no script é um dado público de demonstração.

## Estado do exemplo de passkeys

O exercício já inclui rotas Flask e scripts para cadastro e login. O cadastro solicita a criação de uma credencial. No login, o autenticador usa uma credencial existente para assinar uma resposta a um desafio, e o servidor tenta verificá-la com a chave pública correspondente.

A execução de ponta a ponta ainda depende dos templates HTML, da correção do nome do parâmetro do desafio na verificação do cadastro e do alinhamento do método HTTP entre o script de login e a rota de verificação. O exemplo usa desafios fixos e uma chave pública de demonstração. Ainda faltam desafios gerados por tentativa, persistência da credencial e do contador de assinaturas e criação da sessão após a autenticação.
