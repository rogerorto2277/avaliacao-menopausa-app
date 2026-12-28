// Utilidades comuns (paciente e painel)
const sb = window.supabase.createClient(AV.SUPABASE_URL, AV.SUPABASE_ANON_KEY);
const $ = (s, r = document) => r.querySelector(s);
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const fmt = d => d ? new Date(d).toLocaleString('pt-BR', {dateStyle:'short', timeStyle:'short'}) : '';

const ETAPAS = [
  ['perfil', 'Perfil de saúde', 'Questionário, cerca de 10 minutos'],
  ['aguardando_pedido', 'Pedido de exames', 'A equipe médica analisa e envia o pedido'],
  ['exames', 'Exames no laboratório', 'Você faz e envia os resultados'],
  ['aguardando_plano', 'Seu plano', 'A Dra. avalia exames e histórico'],
  ['plano_pronto', 'Plano de tratamento e dúvidas', 'Plano por escrito e acompanhamento']
];
const idx = st => ETAPAS.findIndex(e => e[0] === st);

function loginView(el, titulo) {
  el.innerHTML = `<div class="card"><h2>${titulo}</h2>
    <p>Digite o seu e-mail. Enviaremos um link para você entrar, sem senha.</p>
    <label for="em">E-mail</label><input id="em" type="email" autocomplete="email" placeholder="voce@email.com">
    <div id="msg"></div>
    <p style="margin-top:16px"><button class="btn" id="go">Receber link de acesso</button></p></div>`;
  $('#go').onclick = async () => {
    const email = $('#em').value.trim().toLowerCase();
    if (!/^\S+@\S+\.\S+$/.test(email)) { $('#msg').innerHTML = '<div class="err">Confira o e-mail.</div>'; return; }
    $('#go').disabled = true;
    const { error } = await sb.auth.signInWithOtp({ email, options: { emailRedirectTo: location.origin + location.pathname, shouldCreateUser: true } });
    $('#msg').innerHTML = error ? `<div class="err">${esc(error.message)}</div>` : '<div class="ok">Pronto! Abra o link que enviamos para o seu e-mail.</div>';
    $('#go').disabled = false;
  };
}

function timeline(status) {
  const i = idx(status);
  return `<ul class="tl">${ETAPAS.map((e, k) => `<li class="${k < i ? 'done' : k === i ? 'now' : ''}"><span class="n">${k < i ? '✓' : k + 1}</span><span>${e[1]}<small>${e[2]}</small></span></li>`).join('')}</ul>`;
}

function chatHTML(msgs) {
  return `<div class="chat" id="chat">${msgs.map(m => `<div class="msg ${m.autor}">${esc(m.texto)}<small>${m.autor === 'medica' ? 'Equipe médica' : 'Você'} · ${fmt(m.criado_em)}</small></div>`).join('') || '<small>Nenhuma mensagem ainda.</small>'}</div>`;
}
