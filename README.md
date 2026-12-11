# JK Finanças

App simples de finanças pessoais para celular: registre **dívidas**, **contas a pagar** e **valores a receber** usando só apelido, valor e data — sem CPF, cartão, conta bancária ou senhas.

## Funcionalidades

- Resumo do mês: saldo previsto, a pagar, a receber, dívidas em aberto e atrasados
- Lançamentos parcelados (cria uma parcela por mês)
- Lançamentos recorrentes (ex.: salário todo dia 10, nos próximos 12 meses)
- Marcar como pago/recebido com um toque
- Filtros: a pagar, a receber, dívidas, atrasados
- Bloqueio de números longos (CPF, cartão, conta) nas descrições
- Backup e restauração por texto (copiar/colar)
- Painel de ações da B3 (BBSE3, MGLU3, PETR4…) com cotações via brapi.dev, atraso de até 30 minutos
- Bitcoin, Ethereum e Solana em reais, com variação de 24h (CoinGecko, sem chave)
- Login com Google ou e-mail e senha, com sincronização entre aparelhos (Firebase)
- Tema claro e escuro, nas cores da marca JK

## Arquivos

| Arquivo | Para que serve |
|---|---|
| `index.html` | O app inteiro (HTML, CSS e JavaScript num arquivo só) |
| `icone-180.png` | Ícone para a tela inicial |
| `jk-financas-app-icone-1024.png` | Ícone em alta resolução (lojas de apps) |
| `jk-financas-logo.png` | Logo completo com "FINANÇAS" |
| `thumb.png` | Imagem de capa para links compartilhados |

## Onde os dados ficam

- **Dentro do Claude:** o app usa a área privada de cada usuário na conta Claude.
- **Fora do Claude** (abrindo o `index.html` direto ou hospedando no GitHub Pages): os dados ficam salvos **só no navegador do aparelho** (localStorage). Use o backup em Ajustes com frequência.

## Testar no computador

Abra o `index.html` no navegador. Não precisa instalar nada.

## Publicar grátis no GitHub Pages

1. No repositório, vá em **Settings → Pages**.
2. Em **Source**, escolha a branch `main` e a pasta `/ (root)`.
3. Salve. Em alguns minutos o app estará em `https://SEU-USUARIO.github.io/NOME-DO-REPOSITORIO/`.

## Próximos passos

- Empacotar para Android e iOS (Capacitor)

## Cotações de ações

O painel usa a API gratuita da [brapi.dev](https://brapi.dev). MGLU3, PETR4, VALE3 e ITUB4 funcionam sem chave; para outras ações, cada pessoa cria uma conta grátis, gera sua chave e cola em **Ajustes → Cotações de ações**. A chave fica salva só no aparelho, nunca no código. O painel só funciona fora do Claude (ex.: GitHub Pages).
- Lembretes de vencimento no celular

## Login e sincronização (Firebase)

- `firebase-config.js`: dados do projeto Firebase. Enquanto estiver `null`, o app funciona sem login, salvando só no aparelho.
- `firestore.rules`: regras de segurança. Cada usuário só acessa `users/{seu-id}/lancamentos`.
- No Firebase: ative **Authentication** (Google e E-mail/senha), crie o **Firestore**, cole as regras e adicione `jc-juunior.github.io` em **Authentication → Settings → Authorized domains**.
