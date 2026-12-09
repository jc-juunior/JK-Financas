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
- Lembretes de vencimento no celular
