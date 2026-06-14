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

  if (nome === 'hoteis')      carregarHoteis();
  if (nome === 'quartos')     carregarTodosQuartos();
  if (nome === 'avaliacoes')  carregarAvaliacoes();
  if (nome === 'regioes')     carregarRegioes();
  if (nome === 'restaurante') carregarSelectHoteis('restauranteHotel');
  if (nome === 'bar')         carregarSelectHoteis('barHotel');
  if (nome === 'piscina')     carregarSelectHoteis('piscinaHotel');
  if (nome === 'ginasio')     carregarSelectHoteis('ginasioHotel');
  if (nome === 'spa')         carregarSelectHoteis('spaHotel');
  if (nome === 'sala')        carregarSelectHoteis('salaHotel');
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

// ── RESTAURANTE ───────────────────────────────────────
async function carregarSelectHoteis(selectId) {
  const select = document.getElementById(selectId);
  if (!select) return;
  const res    = await fetch(`${API}/hoteis`);
  const hoteis = await res.json();
  select.innerHTML = '<option value="">-- Selecciona --</option>';
  hoteis.forEach(h => {
    select.innerHTML += `<option value="${h.id}">${h.nome}</option>`;
  });
}

async function salvarRestaurante() {
  const id    = document.getElementById('restauranteId').value;
  const hotel = document.getElementById('restauranteHotel').value;
  const nome  = document.getElementById('restauranteNome').value.trim();

  if (!hotel) return mostrarMsg('msgRestaurante', 'Selecciona um hotel.', true);
  if (!nome)  return mostrarMsg('msgRestaurante', 'O nome é obrigatório.', true);

  const corpo = {
    hotel_id:      hotel,
    nome,
    descricao:     document.getElementById('restauranteDescricao').value || null,
    hora_abertura: document.getElementById('restauranteAbertura').value  || null,
    hora_fecho:    document.getElementById('restauranteFecho').value     || null,
    foto_url_1:    document.getElementById('restauranteFoto1').value     || null,
    foto_url_2:    document.getElementById('restauranteFoto2').value     || null,
    foto_url_3:    document.getElementById('restauranteFoto3').value     || null,
    foto_prato_1:  document.getElementById('restaurantePrato1').value    || null,
    foto_prato_2:  document.getElementById('restaurantePrato2').value    || null,
    foto_prato_3:  document.getElementById('restaurantePrato3').value    || null,
  };

  try {
    const url    = id ? `${API}/restaurante/${id}` : `${API}/restaurante`;
    const method = id ? 'PUT' : 'POST';
    const res    = await fetch(url, {
      method,
      headers: { 'Content-Type': 'application/json', 'Authorization': `Bearer ${token}` },
      body: JSON.stringify(corpo)
    });
    res.ok ? (mostrarMsg('msgRestaurante', 'Guardado!'), limparFormRestaurante())
           : mostrarMsg('msgRestaurante', 'Erro ao guardar.', true);
  } catch {
    mostrarMsg('msgRestaurante', 'Erro de ligação.', true);
  }
}

function limparFormRestaurante() {
  ['restauranteId','restauranteHotel','restauranteNome','restauranteDescricao',
   'restauranteAbertura','restauranteFecho','restauranteFoto1','restauranteFoto2',
   'restauranteFoto3','restaurantePrato1','restaurantePrato2','restaurantePrato3'
  ].forEach(id => document.getElementById(id).value = '');
}

// ── BAR ───────────────────────────────────────────────
async function salvarBar() {
  const id    = document.getElementById('barId').value;
  const hotel = document.getElementById('barHotel').value;
  const nome  = document.getElementById('barNome').value.trim();

  if (!hotel) return mostrarMsg('msgBar', 'Selecciona um hotel.', true);
  if (!nome)  return mostrarMsg('msgBar', 'O nome é obrigatório.', true);

  const corpo = {
    hotel_id:      hotel,
    nome,
    descricao:     document.getElementById('barDescricao').value || null,
    hora_abertura: document.getElementById('barAbertura').value  || null,
    hora_fecho:    document.getElementById('barFecho').value     || null,
    foto_url_1:    document.getElementById('barFoto1').value     || null,
    foto_url_2:    document.getElementById('barFoto2').value     || null,
    foto_url_3:    document.getElementById('barFoto3').value     || null,
    foto_bebida_1: document.getElementById('barBebida1').value   || null,
    foto_bebida_2: document.getElementById('barBebida2').value   || null,
    foto_bebida_3: document.getElementById('barBebida3').value   || null,
  };

  try {
    const url    = id ? `${API}/bar/${id}` : `${API}/bar`;
    const method = id ? 'PUT' : 'POST';
    const res    = await fetch(url, {
      method,
      headers: { 'Content-Type': 'application/json', 'Authorization': `Bearer ${token}` },
      body: JSON.stringify(corpo)
    });
    res.ok ? (mostrarMsg('msgBar', 'Guardado!'), limparFormBar())
           : mostrarMsg('msgBar', 'Erro ao guardar.', true);
  } catch {
    mostrarMsg('msgBar', 'Erro de ligação.', true);
  }
}

function limparFormBar() {
  ['barId','barHotel','barNome','barDescricao','barAbertura','barFecho',
   'barFoto1','barFoto2','barFoto3','barBebida1','barBebida2','barBebida3'
  ].forEach(id => document.getElementById(id).value = '');
}

// ── PISCINA ───────────────────────────────────────────
async function salvarPiscina() {
  const id    = document.getElementById('piscinaId').value;
  const hotel = document.getElementById('piscinaHotel').value;

  if (!hotel) return mostrarMsg('msgPiscina', 'Selecciona um hotel.', true);

  const corpo = {
    hotel_id:   hotel,
    descricao:  document.getElementById('piscinaDescricao').value || null,
    foto_url_1: document.getElementById('piscinaFoto1').value     || null,
    foto_url_2: document.getElementById('piscinaFoto2').value     || null,
    foto_url_3: document.getElementById('piscinaFoto3').value     || null,
  };

  try {
    const url    = id ? `${API}/piscina/${id}` : `${API}/piscina`;
    const method = id ? 'PUT' : 'POST';
    const res    = await fetch(url, {
      method,
      headers: { 'Content-Type': 'application/json', 'Authorization': `Bearer ${token}` },
      body: JSON.stringify(corpo)
    });
    res.ok ? (mostrarMsg('msgPiscina', 'Guardado!'), limparFormPiscina())
           : mostrarMsg('msgPiscina', 'Erro ao guardar.', true);
  } catch {
    mostrarMsg('msgPiscina', 'Erro de ligação.', true);
  }
}

function limparFormPiscina() {
  ['piscinaId','piscinaHotel','piscinaDescricao','piscinaFoto1','piscinaFoto2','piscinaFoto3'
  ].forEach(id => document.getElementById(id).value = '');
}

// ── GINÁSIO ───────────────────────────────────────────
async function salvarGinasio() {
  const id    = document.getElementById('ginasioId').value;
  const hotel = document.getElementById('ginasioHotel').value;

  if (!hotel) return mostrarMsg('msgGinasio', 'Selecciona um hotel.', true);

  const corpo = {
    hotel_id:   hotel,
    descricao:  document.getElementById('ginasioDescricao').value || null,
    foto_url_1: document.getElementById('ginasioFoto1').value     || null,
    foto_url_2: document.getElementById('ginasioFoto2').value     || null,
    foto_url_3: document.getElementById('ginasioFoto3').value     || null,
  };

  try {
    const url    = id ? `${API}/ginasio/${id}` : `${API}/ginasio`;
    const method = id ? 'PUT' : 'POST';
    const res    = await fetch(url, {
      method,
      headers: { 'Content-Type': 'application/json', 'Authorization': `Bearer ${token}` },
      body: JSON.stringify(corpo)
    });
    res.ok ? (mostrarMsg('msgGinasio', 'Guardado!'), limparFormGinasio())
           : mostrarMsg('msgGinasio', 'Erro ao guardar.', true);
  } catch {
    mostrarMsg('msgGinasio', 'Erro de ligação.', true);
  }
}

function limparFormGinasio() {
  ['ginasioId','ginasioHotel','ginasioDescricao','ginasioFoto1','ginasioFoto2','ginasioFoto3'
  ].forEach(id => document.getElementById(id).value = '');
}

// ── SPA ───────────────────────────────────────────────
async function salvarSpa() {
  const id    = document.getElementById('spaId').value;
  const hotel = document.getElementById('spaHotel').value;

  if (!hotel) return mostrarMsg('msgSpa', 'Selecciona um hotel.', true);

  const corpo = {
    hotel_id:   hotel,
    descricao:  document.getElementById('spaDescricao').value || null,
    foto_url_1: document.getElementById('spaFoto1').value     || null,
    foto_url_2: document.getElementById('spaFoto2').value     || null,
    foto_url_3: document.getElementById('spaFoto3').value     || null,
  };

  try {
    const url    = id ? `${API}/spa/${id}` : `${API}/spa`;
    const method = id ? 'PUT' : 'POST';
    const res    = await fetch(url, {
      method,
      headers: { 'Content-Type': 'application/json', 'Authorization': `Bearer ${token}` },
      body: JSON.stringify(corpo)
    });
    res.ok ? (mostrarMsg('msgSpa', 'Guardado!'), limparFormSpa())
           : mostrarMsg('msgSpa', 'Erro ao guardar.', true);
  } catch {
    mostrarMsg('msgSpa', 'Erro de ligação.', true);
  }
}

function limparFormSpa() {
  ['spaId','spaHotel','spaDescricao','spaFoto1','spaFoto2','spaFoto3'
  ].forEach(id => document.getElementById(id).value = '');
}

// ── SALA DE CONFERÊNCIAS ──────────────────────────────
async function salvarSala() {
  const id    = document.getElementById('salaId').value;
  const hotel = document.getElementById('salaHotel').value;
  const nome  = document.getElementById('salaNome').value.trim();

  if (!hotel) return mostrarMsg('msgSala', 'Selecciona um hotel.', true);
  if (!nome)  return mostrarMsg('msgSala', 'O nome é obrigatório.', true);

  const corpo = {
    hotel_id:   hotel,
    nome,
    descricao:  document.getElementById('salaDescricao').value || null,
    lotacao:    document.getElementById('salaLotacao').value   || null,
    foto_url_1: document.getElementById('salaFoto1').value     || null,
    foto_url_2: document.getElementById('salaFoto2').value     || null,
    foto_url_3: document.getElementById('salaFoto3').value     || null,
  };

  try {
    const url    = id ? `${API}/sala_conferencias/${id}` : `${API}/sala_conferencias`;
    const method = id ? 'PUT' : 'POST';
    const res    = await fetch(url, {
      method,
      headers: { 'Content-Type': 'application/json', 'Authorization': `Bearer ${token}` },
      body: JSON.stringify(corpo)
    });
    res.ok ? (mostrarMsg('msgSala', 'Guardado!'), limparFormSala())
           : mostrarMsg('msgSala', 'Erro ao guardar.', true);
  } catch {
    mostrarMsg('msgSala', 'Erro de ligação.', true);
  }
}

function limparFormSala() {
  ['salaId','salaHotel','salaNome','salaDescricao','salaLotacao',
   'salaFoto1','salaFoto2','salaFoto3'
  ].forEach(id => document.getElementById(id).value = '');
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
