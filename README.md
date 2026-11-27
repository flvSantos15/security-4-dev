# Segurança para Devs

[Português](README.md) · [English](README.en.md)

Portfólio de estudos com exemplos em Python e JavaScript sobre autenticação. O repositório reúne dois exercícios do curso **Segurança para Devs**, com foco em preparar uma conta para usar códigos temporários e em entender o fluxo de cadastro de passkeys entre navegador e servidor.

O curso parte de um problema prático: vulnerabilidades podem comprometer dados, usuários e operações mesmo quando o software atende aos requisitos funcionais. A formação aborda autenticação, autorização, prevenção de ataques, proteção de dados sensíveis, gestão de segredos, análise de superfície de ataque, modelagem de ameaças e segurança em infraestrutura. Os exemplos abaixo mostram o recorte de autenticação disponível neste repositório.

## O que você pode avaliar no código

| Exercício | O que o código demonstra | Onde revisar |
| --- | --- | --- |
| **Aula 5 · Configuração de TOTP** | Uso de PyOTP para montar uma URI de configuração de senha de uso único baseada em tempo (TOTP) e de Segno para exibi-la como QR code no terminal. | [Script Python](aula5-python-implementing-otp/otp.py) · [Dependências](aula5-python-implementing-otp/requirements.txt) |
| **Aula 6 · Cadastro de passkeys com WebAuthn** | Estrutura de um fluxo em que o Flask gera as opções de cadastro, o JavaScript aciona o autenticador via SimpleWebAuthn e envia a resposta ao servidor. O código prevê verificações de origem, identificador da aplicação (RP ID), desafio e verificação do usuário. | [Servidor Flask](aula6-generating-passkey-fido/app.py) · [Código do navegador](aula6-generating-passkey-fido/register.js) |

Para quem atua na busca ou avaliação de talentos, esses exemplos servem de ponto de partida para uma conversa sobre integração entre frontend e backend, uso de bibliotecas de autenticação e decisões de segurança. Dois bons pontos para explorar são como proteger o segredo compartilhado no TOTP e como vincular um desafio WebAuthn a uma tentativa de cadastro.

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

O cadastro de passkeys está em desenvolvimento. O código versionado ainda precisa dos templates HTML, de correções na integração entre cliente e servidor e de um desafio gerado por tentativa. O armazenamento da credencial e o fluxo de login com a passkey também estão pendentes. A aula pode ser revisada pelo código-fonte enquanto a demonstração de ponta a ponta estiver incompleta.
