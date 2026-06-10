const API = 'http://localhost:3000';

let todosHoteis  = [];
let regiaoActiva = null;

//  Iniciar 
document.addEventListener('DOMContentLoaded', () => {
  carregarRegioes();
  carregarHoteis();

  document.getElementById('btnPesquisar').addEventListener('click', pesquisar);
  document.getElementById('inputPesquisa').addEventListener('keydown', (e) => {
    if (e.key === 'Enter') pesquisar();
  });

  // Verificar se veio com parâmetros da página inicial
  const params   = new URLSearchParams(window.location.search);
  const pesquisa = params.get('pesquisa');
  const regiao   = params.get('regiao');

  if (pesquisa) {
    document.getElementById('inputPesquisa').value = pesquisa;
  }

  if (regiao) {
    regiaoActiva = regiao;
  }
});

//  Carregar regiões ──
async function carregarRegioes() {
  const container = document.getElementById('tagsRegiao');
  if (!container) return;
  try {
    const res  = await fetch(`${API}/regioes`);
    const data = await res.json();
    container.innerHTML = '';

    // Tag "Todos"
    const tagTodos = document.createElement('span');
    tagTodos.className = 'tag' + (!regiaoActiva ? ' ativo' : '');
    tagTodos.textContent = 'Todos';
    tagTodos.addEventListener('click', () => {
      regiaoActiva = null;
      document.getElementById('inputPesquisa').value = '';
      actualizarTagsActivas(null);
      filtrarHoteis();
    });
    container.appendChild(tagTodos);

    data.forEach(regiao => {
      const tag = document.createElement('span');
      tag.className = 'tag' + (regiaoActiva == regiao.id ? ' ativo' : '');
      tag.textContent = regiao.nome;
      tag.dataset.id  = regiao.id;
      tag.addEventListener('click', () => {
        regiaoActiva = regiao.id;
        document.getElementById('inputPesquisa').value = '';
        actualizarTagsActivas(regiao.id);
        filtrarHoteis();
      });
      container.appendChild(tag);
    });

  } catch {
    container.innerHTML = '<p class="sem-dados">Erro ao carregar regiões.</p>';
  }
}

//  Carregar todos os hotéis 
async function carregarHoteis() {
  const container = document.getElementById('hoteisGrid');
  if (!container) return;
  try {
    const res  = await fetch(`${API}/hoteis`);
    todosHoteis = await res.json();
    filtrarHoteis();
  } catch {
    container.innerHTML = `
      <div class="vazio">
        <div class="icone"></div>
        <p>Erro ao carregar hotéis. Verifica a ligação ao servidor.</p>
      </div>`;
  }
}

//  Filtrar hotéis 
function filtrarHoteis() {
  const pesquisa = document.getElementById('inputPesquisa').value.trim().toLowerCase();
  let lista = [...todosHoteis];

  // Filtro por região
  if (regiaoActiva) {
    lista = lista.filter(h => h.regiao_id == regiaoActiva);
  }

  // Filtro por pesquisa de texto
  if (pesquisa) {
    lista = lista.filter(h =>
      h.nome.toLowerCase().includes(pesquisa) ||
      (h.regiao_nome && h.regiao_nome.toLowerCase().includes(pesquisa)) ||
      (h.descricao && h.descricao.toLowerCase().includes(pesquisa))
    );
  }

  renderizarHoteis(lista);
}

//  Pesquisar 
function pesquisar() {
  regiaoActiva = null;
  actualizarTagsActivas(null);
  filtrarHoteis();
}

//  Actualizar tags activas ──
function actualizarTagsActivas(regiaoId) {
  document.querySelectorAll('#tagsRegiao .tag').forEach(tag => {
    if (regiaoId === null) {
      tag.classList.toggle('ativo', tag.textContent === 'Todos');
    } else {
      tag.classList.toggle('ativo', tag.dataset.id == regiaoId);
    }
  });
}

//  Renderizar hotéis ──
function renderizarHoteis(lista) {
  const container  = document.getElementById('hoteisGrid');
  const infoEl     = document.getElementById('resultadoInfo');

  if (infoEl) {
    infoEl.textContent = `${lista.length} hotel${lista.length !== 1 ? 'is' : ''} encontrado${lista.length !== 1 ? 's' : ''}`;
  }

  if (!lista.length) {
    container.innerHTML = `
      <div class="vazio">
        <div class="icone"></div>
        <p>Nenhum hotel encontrado. Tenta outra pesquisa.</p>
      </div>`;
    return;
  }

  container.innerHTML = '';
  lista.forEach(hotel => container.appendChild(criarCard(hotel)));
}

//  Criar card 
function criarCard(hotel) {
  const card = document.createElement('div');
  card.className = 'hotel-card';
  card.addEventListener('click', () => {
    window.location.href = `hotel.html?id=${hotel.id}`;
  });

  const estrelas = '★'.repeat(hotel.estrelas || 0) + '☆'.repeat(5 - (hotel.estrelas || 0));

  card.innerHTML = `
    <div class="hotel-card-img">
      <img
        src="${hotel.foto_principal || 'https://via.placeholder.com/400x220?text=Hotel'}"
        alt="${hotel.nome}"
        onerror="this.src='https://via.placeholder.com/400x220?text=Hotel'"
      />
    </div>
    <div class="hotel-card-body">
      <div class="hotel-card-regiao">${hotel.regiao_nome || 'Maputo'}</div>
      <h3>${hotel.nome}</h3>
      <p>${hotel.descricao || 'Hotel em Maputo.'}</p>
      <div class="hotel-card-rodape">
        <div class="estrelas">${estrelas}</div>
        <div class="hotel-preco">
          ${hotel.preco_noite
            ? `<strong>${Number(hotel.preco_noite).toLocaleString('pt-MZ')} MT</strong> <small>/noite</small>`
            : 'Sob consulta'}
        </div>
      </div>
    </div>
  `;
  return card;
}
