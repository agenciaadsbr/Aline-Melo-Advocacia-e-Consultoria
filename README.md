# Aline Melo Advocacia e Consultoria — site e LPs

Site estático publicado no Vercel (push na `main` = deploy).

| Página | Arquivo | Site no Supabase |
|---|---|---|
| Home (Trabalho + Família) | `index.html` | `aline-melo` |
| LP Trabalhista | `trabalhista.html` → `/trabalhista` | `aline-melo-trabalhista` |
| Redirect da home | `redirect.html` → `/redirect` | — |
| Redirect da LP Trabalhista | `trabalhista/redirect.html` → `/trabalhista/redirect` | — |
| Painel de leads (login Admin) | `dashboard.html` → `/dashboard` | lê os sites acima |

- Configuração (WhatsApp, Supabase): `assets/js/config.js`. Os botões de WhatsApp levam ao `/redirect`, que abre o WhatsApp; com `whatsappNumber` vazio ele só confirma o recebimento.
- Visitas e leads: Supabase "ADS BR CLIENTES" (`lp_visits` / `lp_leads`). A chave anon só insere; a leitura exige login (RLS + `lp_acessos`).
- O layout vem do canvas de design no Claude; `assets/js/dc-lite.js` preenche os textos e estados (abas, dúvidas, formulário).
