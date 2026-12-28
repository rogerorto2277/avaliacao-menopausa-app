// Preencha com os dados do projeto Supabase (Settings > API). A chave "anon" é pública por desenho;
// a proteção está nas regras (RLS) do schema.sql. NUNCA coloque a service_role aqui.
window.AV = {
  SUPABASE_URL: 'https://pofxjtuiyipcaobniqyp.supabase.co',
  SUPABASE_ANON_KEY: 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InBvZnhqdHVpeWlwY2FvYm5pcXlwIiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTUwODcwNDIsImV4cCI6MjExMDY2MzA0Mn0.yv27wm5bwrzKC0jX2O3kljM6C-lwe1466s3smtQB0Kc',
  PAGAR_URL: 'https://n8n.patriciamiranda.com.br/webhook/av-pagar',  // n8n cria o checkout do Mercado Pago
  PRECO: 'R$ 147',
  DIAS_DUVIDAS: 30
};
