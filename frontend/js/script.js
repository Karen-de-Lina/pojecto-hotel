const API = 'http://localhost:3000';

//  Pesquisa 
document.getElementById('btnPesquisar').addEventListener('click', pesquisar);
document.getElementById('inputPesquisa').addEventListener('keydown', (e) => {
  if (e.key === 'Enter') pesquisar();
});

function pesquisar() {
  const termo = document.getElementById('inputPesquisa').value.trim();
  if (!termo) return;
  window.location.href = `hoteis.html?pesquisa=${encodeURIComponent(termo)}`;
}

//  Carregar regiões 
async function carregarRegioes() {
  const container = document.getElementById('tagsRegiao');
  if (!container) return;
  try {
    const res  = await fetch(`${API}/regioes`);
    const data = await res.json();
    container.innerHTML = '';

    if (!data.length) {
      container.innerHTML = '<p class="sem-dados">Nenhuma região disponível.</p>';
      return;
    }

    data.forEach(regiao => {
      const tag = document.createElement('span');
      tag.className = 'tag';
      tag.textContent = regiao.nome;
      tag.addEventListener('click', () => {
        window.location.href = `hoteis.html?regiao=${regiao.id}`;
      });
      container.appendChild(tag);
    });

  } catch (err) {
    container.innerHTML = '<p class="sem-dados">Não foi possível carregar as regiões.</p>';
  }
}

//  Carregar hotéis em destaque 
async function carregarDestaque() {
  const container = document.getElementById('hoteisDestaque');
  if (!container) return;
  try {
    const res  = await fetch(`${API}/hoteis`);
    const data = await res.json();
    const lista = data.slice(0, 6);
    container.innerHTML = '';

    if (!lista.length) {
      container.innerHTML = `
        <div class="vazio">
          <div class="icone">🏨</div>
          <p>Nenhum hotel disponível de momento.</p>
        </div>`;
      return;
    }

    lista.forEach(hotel => {
      container.appendChild(criarCard(hotel));
    });

  } catch (err) {
    container.innerHTML = '<p class="sem-dados">Erro ao carregar hotéis.</p>';
  }
}

//  Criar card de hotel 
function criarCard(hotel) {
  const card = document.createElement('div');
  card.className = 'hotel-card';
  card.addEventListener('click', () => {
    window.location.href = `hotel.html?id=${hotel.id}`;
  });

  const estrelas = '★'.repeat(hotel.estrelas || 0) + '☆'.repeat(5 - (hotel.estrelas || 0));

  card.innerHTML = `
    <div class="City Lounge Hotel">
      <img
        src="${hotel.foto || 'https://via.placeholder.com/400x220?text=Hotel'}"
        alt="${hotel.nome}"
        onerror="this.src='https://via.placeholder.com/400x220?text=Hotel'"
      />
      <span class="hotel-card-badge">Destaque</span>
    </div>
    <div class="hotel-card-body">
      <div class="hotel-card-regiao">${hotel.regiao_nome || 'Maputo'}</div>
      <h3>${hotel.nome}</h3>
      <p>${hotel.descricao || 'Hotel em Maputo.'}</p>
      <div class="hotel-card-rodape">
        <div class="estrelas">${estrelas}</div>
        <div class="hotel-preco">
          ${hotel.preco_min
            ? `${Number(hotel.preco_min).toLocaleString('pt-MZ')} MT <small>/noite</small>`
            : ''}
        </div>
      </div>
    </div>
  `;
  return card;
}

//  Iniciar 
carregarRegioes();
carregarDestaque();
