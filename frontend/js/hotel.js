const API = 'http://localhost:3000';

// Obter o ID do hotel da URL
const params  = new URLSearchParams(window.location.search);
const hotelId = params.get('id');

// Se não tiver ID, voltar à lista
if (!hotelId) {
  window.location.href = 'hoteis.html';
}

// Iniciar 
document.addEventListener('DOMContentLoaded', () => {
  carregarHotel();
  carregarQuartos();
  carregarAvaliacoes();
  iniciarEstrelasSelector();

  const btnEnviar = document.getElementById('btnEnviar');
  if (btnEnviar) {
    btnEnviar.addEventListener('click', enviarAvaliacao);
  }
});

//  Carregar detalhes do hotel 
async function carregarHotel() {
  const container = document.getElementById('hotelDetalhes');
  if (!container) return;
  try {
    const res   = await fetch(`${API}/hoteis/${hotelId}`);
    const hotel = await res.json();

    const estrelas = '★'.repeat(hotel.estrelas || 0) + '☆'.repeat(5 - (hotel.estrelas || 0));

    container.innerHTML = `
      <div class="hotel-detalhe">

        <!-- Foto -->
        <div class="hotel-detalhe-img">
          <img
            src="${hotel.foto_principal || 'https://via.placeholder.com/900x400?text=Hotel'}"
            alt="${hotel.nome}"
            onerror="this.src='https://via.placeholder.com/900x400?text=Hotel'"
          />
        </div>

        <!-- Informação -->
        <div class="hotel-detalhe-info">
          <div class="hotel-detalhe-regiao">${hotel.regiao_nome || 'Maputo'}</div>
          <h1>${hotel.nome}</h1>

          <div class="hotel-detalhe-estrelas">
            <span class="estrelas">${estrelas}</span>
            <span class="estrelas-texto">${hotel.estrelas || 0} estrelas</span>
          </div>

          <p class="hotel-detalhe-descricao">${hotel.descricao || 'Sem descrição disponível.'}</p>

          <div class="hotel-detalhe-meta">
            ${hotel.endereco ? `
              <div class="meta-item">
                <span class="meta-icone"></span>
                <span>${hotel.endereco}</span>
              </div>` : ''}
            ${hotel.telefone ? `
              <div class="meta-item">
                <span class="meta-icone"></span>
                <span>${hotel.telefone}</span>
              </div>` : ''}
            ${hotel.email ? `
              <div class="meta-item">
                <span class="meta-icone"></span>
                <span>${hotel.email}</span>
              </div>` : ''}
            ${hotel.preco_noite ? `
              <div class="meta-item">
                <span class="meta-icone"></span>
                <span><strong>${Number(hotel.preco_noite).toLocaleString('pt-MZ')} MT</strong> por noite</span>
              </div>` : ''}
          </div>
        </div>

      </div>
    `;


    // Mostrar secção de avaliações
    const secaoAvaliacoes = document.getElementById('secaoAvaliacoes');
    if (secaoAvaliacoes) secaoAvaliacoes.style.display = 'block';

  } catch {
    container.innerHTML = `
      <div class="vazio">
        <div class="icone"></div>
        <p>Não foi possível carregar os detalhes do hotel.</p>
      </div>`;
  }
}

// Carregar quartos 
async function carregarQuartos() {
  const container = document.getElementById('listaQuartos');
  if (!container) return;
  try {
    const res     = await fetch(`${API}/quartos/hotel/${hotelId}`);
    const quartos = await res.json();

    if (!quartos.length) {
      container.innerHTML = '<p class="sem-dados">Nenhum quarto disponível.</p>';
      return;
    }

    quartos.forEach(q => {
  const fotos = [q.foto_url, q.foto_url_2, q.foto_url_3, q.foto_url_4].filter(f => f);
  container.innerHTML += `
    <div class="quarto-card">
      <div class="quarto-fotos">
        ${fotos.map(f => `<img src="${f}" alt="${q.nome}" onerror="this.style.display='none'">`).join('')}
      </div>
      <div class="quarto-info">
        <h3>${q.nome}</h3>
        <p>${q.descricao || ''}</p>
        <div class="quarto-meta">
          <span> <strong>${Number(q.preco).toLocaleString('pt-MZ')} MT</strong> por noite</span>
          <span> ${q.numero_pessoas} pessoa(s)</span>
        </div>
      </div>
    </div>`;
});

  } catch {
    container.innerHTML = '<p class="sem-dados">Erro ao carregar quartos.</p>';
  }
}

//  Carregar avaliações 
async function carregarAvaliacoes() {
  const container = document.getElementById('listaAvaliacoes');
  if (!container) return;
  try {
    const res  = await fetch(`${API}/avaliacoes/hotel/${hotelId}`);
    const data = await res.json();

    if (!data.length) {
      container.innerHTML = `
        <div class="vazio">
          <div class="icone"></div>
          <p>Ainda não há avaliações. Sê o primeiro!</p>
        </div>`;
      return;
    }

    container.innerHTML = '';
    data.forEach(av => {
      const estrelas = '★'.repeat(av.nota || 0) + '☆'.repeat(5 - (av.nota || 0));
      const card = document.createElement('div');
      card.className = 'avaliacao-card';
      card.innerHTML = `
        <div class="avaliacao-topo">
          <span class="avaliacao-autor">${av.nome}</span>
          <span class="avaliacao-nota">${estrelas}</span>
        </div>
        <p class="avaliacao-texto">${av.comentario || ''}</p>
      `;
      container.appendChild(card);
    });

  } catch {
    container.innerHTML = '<p class="sem-dados">Erro ao carregar avaliações.</p>';
  }
}

//  Selector de estrelas 
function iniciarEstrelasSelector() {
  const estrelas = document.querySelectorAll('#estrelasSelector span');
  estrelas.forEach(estrela => {
    estrela.addEventListener('click', () => {
      const valor = estrela.dataset.valor;
      const inputNota = document.getElementById('inputNota');
      if (inputNota) inputNota.value = valor;
      estrelas.forEach(e => {
        e.classList.toggle('ativo', e.dataset.valor <= valor);
      });
    });

    estrela.addEventListener('mouseover', () => {
      const valor = estrela.dataset.valor;
      estrelas.forEach(e => {
        e.classList.toggle('hover', e.dataset.valor <= valor);
      });
    });

    estrela.addEventListener('mouseout', () => {
      estrelas.forEach(e => e.classList.remove('hover'));
    });
  });
}

//  Enviar avaliação 
async function enviarAvaliacao() {
  const nome       = document.getElementById('inputNome').value.trim();
  const nota       = parseInt(document.getElementById('inputNota').value);
  const comentario = document.getElementById('inputComentario').value.trim();

  // Validar
  if (!nome) {
    mostrarToast('Por favor, escreve o teu nome.', true);
    return;
  }
  if (!nota || nota < 1 || nota > 5) {
    mostrarToast('Por favor, selecciona uma nota de 1 a 5.', true);
    return;
  }
  if (!comentario) {
    mostrarToast('Por favor, escreve um comentário.', true);
    return;
  }

  const btn = document.getElementById('btnEnviar');
  btn.disabled    = true;
  btn.textContent = 'A enviar...';

  try {
    const res = await fetch(`${API}/avaliacoes`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ hotel_id: hotelId, nome, nota, comentario })
    });

    if (res.ok) {
      mostrarToast('Avaliação enviada! Aguarda aprovação.');
      // Limpar formulário
      document.getElementById('inputNome').value       = '';
      document.getElementById('inputComentario').value = '';
      document.getElementById('inputNota').value       = '0';
      document.querySelectorAll('#estrelasSelector span').forEach(e => e.classList.remove('ativo'));
    } else {
      mostrarToast('Erro ao enviar avaliação.', true);
    }

  } catch {
    mostrarToast('Erro de ligação ao servidor.', true);
  } finally {
    btn.disabled    = false;
    btn.textContent = 'Enviar avaliação';
  }
}

//  Toast 
function mostrarToast(mensagem, erro = false) {
  const toast = document.getElementById('toast');
  if (!toast) return;
  toast.textContent = mensagem;
  toast.className   = 'toast show' + (erro ? ' erro' : '');
  setTimeout(() => { toast.className = 'toast'; }, 3500);
}
