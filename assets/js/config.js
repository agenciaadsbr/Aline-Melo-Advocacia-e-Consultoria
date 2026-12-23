/*
 * Configuração da LP — Aline Melo Advocacia e Consultoria
 * ------------------------------------------------------------
 * Tudo o que depende de dados da cliente ou de integrações fica aqui.
 * Campo vazio = recurso desligado (nada é simulado).
 */
window.LP_CONFIG = {
  // WhatsApp da Dra. Aline, só números, com DDI 55 + DDD. Ex.: "5551999999999"
  // Os botões de WhatsApp levam ao /redirect, que abre este número. Se estiver vazio, o /redirect
  // avisa que a equipe vai chamar no WhatsApp informado.
  whatsappNumber: "5551998096997",
  whatsappMessage: "Olá! Vim pelo site e gostaria de receber orientação jurídica.",
  whatsappMessageTrabalhista: "Olá! Vim pela página trabalhista e gostaria de orientação sobre meus direitos.",

  // Tempo de espera no /redirect antes de abrir o WhatsApp (ms)
  redirectDelayMs: 3000,

  // Registro de visitas e leads no Supabase "ADS BR CLIENTES" (tabelas lp_visits / lp_leads, multi-tenant por "site").
  // Painel: /dashboard (login Admin). A chave anon só consegue INSERIR; leitura exige login (RLS + lp_acessos).
  leads: {
    site: "aline-melo",
    supabaseUrl: "https://qxhnjzyhtllmtdrcyygi.supabase.co",
    supabaseAnonKey: "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InF4aG5qenlodGxsbXRkcmN5eWdpIiwicm9sZSI6ImFub24iLCJpYXQiOjE3ODIyMzczNjgsImV4cCI6MjA5NzgxMzM2OH0.DWf4I_x9F--H7ZZHUt_n4V3B__Nlsf1jNZdUV0vNBLU",
    timeoutMs: 4000
  }
};
