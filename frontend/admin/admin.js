const API = 'http://localhost:3000';
let token = localStorage.getItem('token');

// ── INICIAR ───────────────────────────────────────────
window.onload = () => {
  if (token) {
    mostrarPainel();
  } else {
    document.getElementById('loginSection').style.display = 'flex';
  }
};

// ── AUTH ──────────────────────────────────────────────
async function fazerLogin() {
  const email    = document.getElementById('loginEmail').value.trim();
  const password = document.getElementById('loginPassword').value.trim();
  const msg      = document.getElementById('loginMsg');

  if (!email || !password) {
    msg.textContent = 'Preenche o email e a palavra-passe.';
    msg.style.color = 'red';
    return;
  }

  try {
    const res  = await fetch(`${API}/utilizadores/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, password })
    });
    const data = await res.json();

    if (res.ok && data.token) {
      token = data.token;
      localStorage.setItem('token', token);
      mostrarPainel();
    } else {
      msg.textContent = data.erro || 'Credenciais inválidas.';
      msg.style.color = 'red';
    }
  } catch {
    msg.textContent = 'Erro de ligação ao servidor.';
    msg.style.color = 'red';
  }
}

function mostrarPainel() {
  document.getElementById('loginSection').style.display = 'none';
  document.getElementById('headerAdmin').style.display  = 'flex';
  document.getElementById('navAdmin').style.display     = 'flex';
  document.getElementById('adminPanel').style.display   = 'block';
  
  carregarHoteis();
  carregarRegioes();
}

function sair() {
  token = null;
  localStorage.removeItem('token');
  document.getElementById('loginSection').style.display = 'flex';
  document.getElementById('headerAdmin').style.display  = 'none';
  document.getElementById('navAdmin').style.display     = 'none';
  document.getElementById('adminPanel').style.display   = 'none';
}

// ── TABS ──────────────────────────────────────────────
function mudarTab(nome, btn) {
  document.querySelectorAll('.tab-content').forEach(t => t.classList.remove('active'));
  document.querySelectorAll('#navAdmin button').forEach(b => b.classList.remove('active'));

  document.getElementById(`tab-${nome}`).classList.add('active');
  btn.classList.add('active');

  if (nome === 'hoteis')     carregarHoteis();
  if (nome === 'quartos')    carregarTodosQuartos();
  if (nome === 'avaliacoes') carregarAvaliacoes();
  if (nome === 'regioes')    carregarRegioes();
}

// ── HOTÉIS ────────────────────────────────────────────
async function carregarHoteis() {
  const tbody  = document.getElementById('tabelaHoteis');
  const select = document.getElementById('quartoHotel');

  try {
    const res  = await fetch(`${API}/hoteis`);
    const data = await res.json();

    select.innerHTML = '<option value="">-- Selecciona o hotel --</option>';
    data.forEach(h => {
      select.innerHTML += `<option value="${h.id}">${h.nome}</option>`;
    });

    if (!data.length) {
      tbody.innerHTML = '<tr><td colspan="5" style="text-align:center">Nenhum hotel registado.</td></tr>';
      return;
    }

    tbody.innerHTML = '';
    data.forEach(h => {
      tbody.innerHTML += `
        <tr>
          <td>${h.nome}</td>
          <td>${h.regiao_nome || '—'}</td>
          <td>${'★'.repeat(h.estrelas || 0)}</td>
          <td>${h.preco_noite ? Number(h.preco_noite).toLocaleString('pt-MZ') + ' MT' : '—'}</td>
          <td>
            <button class="btn btn-sm btn-edit" onclick="editarHotel(${h.id})">Editar</button>
            <button class="btn btn-sm btn-del"  onclick="eliminarHotel(${h.id}, '${h.nome}')">Eliminar</button>
          </td>
        </tr>`;
    });
  } catch {
    tbody.innerHTML = '<tr><td colspan="5" style="text-align:center">Erro ao carregar hotéis.</td></tr>';
  }
}

async function editarHotel(id) {
  try {
    const res = await fetch(`${API}/hoteis/${id}`);
    const h   = await res.json();

    document.getElementById('formTituloH').textContent = 'Editar Hotel';
    document.getElementById('hotelId').value           = h.id;
    document.getElementById('hotelNome').value         = h.nome        || '';
    document.getElementById('hotelRegiao').value       = h.regiao_id   || '';
    document.getElementById('hotelEstrelas').value     = h.estrelas    || '';
    document.getElementById('hotelPreco').value        = h.preco_noite || '';
    document.getElementById('hotelMorada').value       = h.endereco    || '';
    document.getElementById('hotelTelefone').value     = h.telefone    || '';
    document.getElementById('hotelEmail').value        = h.email       || '';
    document.getElementById('hotelFoto').value         = h.foto_principal || '';
    document.getElementById('hotelDescricao').value    = h.descricao   || '';

    document.querySelector('.add-form').scrollIntoView({ behavior: 'smooth' });
  } catch {
    mostrarMsg('msgHotel', 'Erro ao carregar hotel.', true);
  }
}

async function salvarHotel() {
  const id     = document.getElementById('hotelId').value;
  const nome   = document.getElementById('hotelNome').value.trim();
  const regiao = document.getElementById('hotelRegiao').value;

  if (!nome)   return mostrarMsg('msgHotel', 'O nome é obrigatório.', true);
  if (!regiao) return mostrarMsg('msgHotel', 'Selecciona uma região.', true);

  const corpo = {
    nome,
    regiao_id: regiao,
    estrelas:  document.getElementById('hotelEstrelas').value  || null,
    preco_noite: document.getElementById('hotelPreco').value   || null,
    endereco:  document.getElementById('hotelMorada').value    || null,
    telefone:  document.getElementById('hotelTelefone').value  || null,
    email:     document.getElementById('hotelEmail').value     || null,
    foto_principal: document.getElementById('hotelFoto').value || null,
    descricao: document.getElementById('hotelDescricao').value || null,
  };

  try {
    const url    = id ? `${API}/hoteis/${id}` : `${API}/hoteis`;
    const method = id ? 'PUT' : 'POST';
    const res    = await fetch(url, {
      method,
      headers: { 'Content-Type': 'application/json', 'Authorization': `Bearer ${token}` },
      body: JSON.stringify(corpo)
    });

    if (res.ok) {
      mostrarMsg('msgHotel', id ? 'Hotel actualizado!' : 'Hotel criado!');
      limparFormHotel();
      carregarHoteis();
    } else {
      mostrarMsg('msgHotel', 'Erro ao salvar hotel.', true);
    }
  } catch {
    mostrarMsg('msgHotel', 'Erro de ligação.', true);
  }
}

async function eliminarHotel(id, nome) {
  if (!confirm(`Eliminar "${nome}"?`)) return;
  try {
    const res = await fetch(`${API}/hoteis/${id}`, {
      method: 'DELETE',
      headers: { 'Authorization': `Bearer ${token}` }
    });
    res.ok ? (mostrarMsg('msgHotel', 'Hotel eliminado.'), carregarHoteis())
           : mostrarMsg('msgHotel', 'Erro ao eliminar.', true);
  } catch {
    mostrarMsg('msgHotel', 'Erro de ligação.', true);
  }
}

function limparFormHotel() {
  ['hotelId','hotelNome','hotelRegiao','hotelEstrelas','hotelPreco',
   'hotelMorada','hotelTelefone','hotelEmail','hotelFoto','hotelDescricao'].forEach(id => {
    document.getElementById(id).value = '';
  });
  document.getElementById('formTituloH').textContent = 'Adicionar Hotel';
}

// ── QUARTOS ───────────────────────────────────────────
async function carregarTodosQuartos() {
  const tbody = document.getElementById('tabelaQuartos');
  try {
    const resH   = await fetch(`${API}/hoteis`);
    const hoteis = await resH.json();

    if (!hoteis.length) {
      tbody.innerHTML = '<tr><td colspan="5" style="text-align:center">Nenhum hotel registado ainda.</td></tr>';
      return;
    }

    tbody.innerHTML = '';
    for (const h of hoteis) {
      const resQ   = await fetch(`${API}/quartos/hotel/${h.id}`);
      const quartos = await resQ.json();
      quartos.forEach(q => {
        tbody.innerHTML += `
          <tr>
            <td>${h.nome}</td>
            <td>${q.nome}</td>
            <td>${q.preco ? Number(q.preco).toLocaleString('pt-MZ') + ' MT' : '—'}</td>
            <td>${q.numero_pessoas || '—'}</td>
            <td>
              <button class="btn btn-sm btn-edit" onclick="editarQuarto(${q.id})">Editar</button>
              <button class="btn btn-sm btn-del"  onclick="eliminarQuarto(${q.id}, '${q.nome}')">Eliminar</button>
            </td>
          </tr>`;
      });
    }

    if (!tbody.innerHTML) {
      tbody.innerHTML = '<tr><td colspan="5" style="text-align:center">Nenhum quarto registado.</td></tr>';
    }
  } catch {
    tbody.innerHTML = '<tr><td colspan="5" style="text-align:center">Erro ao carregar quartos.</td></tr>';
  }
}

async function editarQuarto(id) {
  try {
    const res = await fetch(`${API}/quartos/${id}`);
    const q   = await res.json();

    document.getElementById('formTituloQ').textContent  = 'Editar Quarto';
    document.getElementById('quartoId').value           = q.id;
    document.getElementById('quartoHotel').value        = q.hotel_id       || '';
    document.getElementById('quartoNome').value         = q.nome           || '';
    document.getElementById('quartoPreco').value        = q.preco          || '';
    document.getElementById('quartoNrPessoas').value    = q.numero_pessoas || '';
    document.getElementById('quartoFoto').value         = q.foto_url       || '';
    document.getElementById('quartoFoto2').value        = q.foto_url_2     || '';
    document.getElementById('quartoFoto3').value        = q.foto_url_3     || '';
    document.getElementById('quartoFoto4').value        = q.foto_url_4     || '';
    document.getElementById('quartoDescricao').value    = q.descricao      || '';

    document.getElementById('tab-quartos').querySelector('.add-form').scrollIntoView({ behavior: 'smooth' });
  } catch {
    mostrarMsg('msgQuarto', 'Erro ao carregar quarto.', true);
  }
}

async function salvarQuarto() {
  const id     = document.getElementById('quartoId').value;
  const hotel  = document.getElementById('quartoHotel').value;
  const nome   = document.getElementById('quartoNome').value.trim();
  const preco  = document.getElementById('quartoPreco').value;

  if (!hotel) return mostrarMsg('msgQuarto', 'Selecciona um hotel.', true);
  if (!nome)  return mostrarMsg('msgQuarto', 'O nome é obrigatório.', true);
  if (!preco) return mostrarMsg('msgQuarto', 'O preço é obrigatório.', true);

  const corpo = {
    hotel_id:       hotel,
    nome,
    preco,
    numero_pessoas: document.getElementById('quartoNrPessoas').value || null,
    foto_url:       document.getElementById('quartoFoto').value      || null,
    foto_url_2:     document.getElementById('quartoFoto2').value     || null,
    foto_url_3:     document.getElementById('quartoFoto3').value     || null,
    foto_url_4:     document.getElementById('quartoFoto4').value     || null,
    descricao:      document.getElementById('quartoDescricao').value || null,
  };

  try {
    const url    = id ? `${API}/quartos/${id}` : `${API}/quartos`;
    const method = id ? 'PUT' : 'POST';
    const res    = await fetch(url, {
      method,
      headers: { 'Content-Type': 'application/json', 'Authorization': `Bearer ${token}` },
      body: JSON.stringify(corpo)
    });

    if (res.ok) {
      mostrarMsg('msgQuarto', id ? 'Quarto actualizado!' : 'Quarto criado!');
      limparFormQuarto();
      carregarTodosQuartos();
    } else {
      mostrarMsg('msgQuarto', 'Erro ao salvar quarto.', true);
    }
  } catch {
    mostrarMsg('msgQuarto', 'Erro de ligação.', true);
  }
}

async function eliminarQuarto(id, nome) {
  if (!confirm(`Eliminar "${nome}"?`)) return;
  try {
    const res = await fetch(`${API}/quartos/${id}`, {
      method: 'DELETE',
      headers: { 'Authorization': `Bearer ${token}` }
    });
    res.ok ? (mostrarMsg('msgQuarto', 'Quarto eliminado.'), carregarTodosQuartos())
           : mostrarMsg('msgQuarto', 'Erro ao eliminar.', true);
  } catch {
    mostrarMsg('msgQuarto', 'Erro de ligação.', true);
  }
}

function limparFormQuarto() {
  ['quartoId','quartoHotel','quartoNome','quartoPreco',
   'quartoNrPessoas','quartoFoto','quartoDescricao'].forEach(id => {
    document.getElementById(id).value = '';
  });
  document.getElementById('formTituloQ').textContent = 'Adicionar Quarto';
}

// ── AVALIAÇÕES ────────────────────────────────────────
async function carregarAvaliacoes() {
  const container = document.getElementById('tabelaAvaliacoes');
  try {
    const res  = await fetch(`${API}/avaliacoes/pendentes`, {
      headers: { 'Authorization': `Bearer ${token}` }
    });
    const data = await res.json();

    if (!data.length) {
      container.innerHTML = '<p style="text-align:center; padding:20px;">Nenhuma avaliação pendente.</p>';
      return;
    }

    container.innerHTML = '';
    data.forEach(av => {
      const div = document.createElement('div');
      div.className = 'avaliacao-card';
      div.innerHTML = `
        <div class="avaliacao-topo">
          <div>
            <strong>${av.nome}</strong>
            <span>Hotel: ${av.hotel_nome || '—'}</span>
          </div>
          <span>${'★'.repeat(av.nota)}${'☆'.repeat(5 - av.nota)}</span>
        </div>
        <p>${av.comentario || ''}</p>
        <div class="avaliacao-acoes">
          <button class="btn btn-success" onclick="aprovarAvaliacao(${av.id}, this)">✓ Aprovar</button>
          <button class="btn btn-del"     onclick="rejeitarAvaliacao(${av.id}, this)">✕ Rejeitar</button>
        </div>`;
      container.appendChild(div);
    });
  } catch {
    container.innerHTML = '<p style="text-align:center">Erro ao carregar avaliações.</p>';
  }
}

async function aprovarAvaliacao(id, btn) {
  btn.disabled = true;
  try {
    const res = await fetch(`${API}/avaliacoes/${id}/aprovar`, {
      method: 'PATCH',
      headers: { 'Authorization': `Bearer ${token}` }
    });
    res.ok ? btn.closest('.avaliacao-card').remove()
           : (btn.disabled = false, alert('Erro ao aprovar.'));
  } catch {
    btn.disabled = false;
  }
}

async function rejeitarAvaliacao(id, btn) {
  if (!confirm('Rejeitar esta avaliação?')) return;
  btn.disabled = true;
  try {
    const res = await fetch(`${API}/avaliacoes/${id}`, {
      method: 'DELETE',
      headers: { 'Authorization': `Bearer ${token}` }
    });
    res.ok ? btn.closest('.avaliacao-card').remove()
           : (btn.disabled = false, alert('Erro ao rejeitar.'));
  } catch {
    btn.disabled = false;
  }
}

// ── REGIÕES ───────────────────────────────────────────
async function carregarRegioes() {
  const tbody  = document.getElementById('tabelaRegioes');
  const select = document.getElementById('hotelRegiao');

  try {
    const res  = await fetch(`${API}/regioes`);
    const data = await res.json();

    select.innerHTML = '<option value="">-- Selecciona --</option>';
    data.forEach(r => {
      select.innerHTML += `<option value="${r.id}">${r.nome}</option>`;
    });

    if (!data.length) {
      tbody.innerHTML = '<tr><td colspan="3" style="text-align:center">Nenhuma região registada.</td></tr>';
      return;
    }

    tbody.innerHTML = '';
    data.forEach(r => {
      tbody.innerHTML += `
        <tr>
          <td>${r.nome}</td>
          <td>${r.provincia || '—'}</td>
          <td>
            <button class="btn btn-sm btn-del" onclick="eliminarRegiao(${r.id}, '${r.nome}')">Eliminar</button>
          </td>
        </tr>`;
    });
  } catch {
    tbody.innerHTML = '<tr><td colspan="3" style="text-align:center">Erro ao carregar regiões.</td></tr>';
  }
}

async function salvarRegiao() {
  const nome      = document.getElementById('regiaoNome').value.trim();
  const Cidade    = document.getElementById('regiaoCidade').value.trim();
  const descricao = document.getElementById('regiaoDescricao').value.trim();

  if (!nome) return mostrarMsg('msgRegiao', 'O nome é obrigatório.', true);

  try {
    const res = await fetch(`${API}/regioes`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'Authorization': `Bearer ${token}` },
      body: JSON.stringify({ nome, Cidade, descricao })
    });

    if (res.ok) {
      mostrarMsg('msgRegiao', 'Região criada!');
      document.getElementById('regiaoNome').value      = '';
      document.getElementById('regiaoCidade').value = '';
      document.getElementById('regiaoDescricao').value = '';
      carregarRegioes();
    } else {
      mostrarMsg('msgRegiao', 'Erro ao criar região.', true);
    }
  } catch {
    mostrarMsg('msgRegiao', 'Erro de ligação.', true);
  }
}

async function eliminarRegiao(id, nome) {
  if (!confirm(`Eliminar "${nome}"?`)) return;
  try {
    const res = await fetch(`${API}/regioes/${id}`, {
      method: 'DELETE',
      headers: { 'Authorization': `Bearer ${token}` }
    });
    res.ok ? (mostrarMsg('msgRegiao', 'Região eliminada.'), carregarRegioes())
           : mostrarMsg('msgRegiao', 'Erro ao eliminar.', true);
  } catch {
    mostrarMsg('msgRegiao', 'Erro de ligação.', true);
  }
}

// ── UTILITÁRIO ────────────────────────────────────────
function mostrarMsg(id, texto, erro = false) {
  const el = document.getElementById(id);
  el.textContent  = texto;
  el.style.color  = erro ? 'red' : 'green';
  setTimeout(() => el.textContent = '', 3500);
}
