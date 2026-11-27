(function(){

  const form = document.getElementById('form-avaliacao');

  if(!form) return;

  const CHAVE = 'pg_avaliacoes';
  const estrelas = Array.from(document.querySelectorAll('.estrela'));
  const textoEstrelas = document.getElementById('estrelas-texto');
  const muralLista = document.getElementById('mural-lista');
  const mediaNota = document.getElementById('media-nota');
  const mediaEstrelas = document.getElementById('media-estrelas');
  const mediaTotal = document.getElementById('media-total');
  const btn = document.getElementById('btn-avaliacao');

  let nota = 0;

  function pintarEstrelas(valor){
    estrelas.forEach(estrela => {
      const n = Number(estrela.dataset.nota);
      estrela.classList.toggle('ativa', n <= valor);
      estrela.setAttribute('aria-checked', String(n === valor));
    });
  }

  estrelas.forEach(estrela => {

    estrela.addEventListener('click', () => {

      nota = Number(estrela.dataset.nota);
      pintarEstrelas(nota);

      const rotulos = {
        1: 'Muito ruim',
        2: 'Ruim',
        3: 'Regular',
        4: 'Bom',
        5: 'Excelente'
      };

      textoEstrelas.textContent = rotulos[nota];

    });

    estrela.addEventListener('mouseenter', () => pintarEstrelas(Number(estrela.dataset.nota)));

  });

  document.getElementById('estrelas').addEventListener('mouseleave', () => pintarEstrelas(nota));

  function carregar(){

    try{
      return JSON.parse(localStorage.getItem(CHAVE)) || [];
    }catch(e){
      return [];
    }

  }

  function salvar(lista){

    try{
      localStorage.setItem(CHAVE, JSON.stringify(lista));
    }catch(e){}

  }

  function estrelasTexto(quantidade){
    return '★'.repeat(quantidade) + '☆'.repeat(5 - quantidade);
  }

  function renderizar(){

    const lista = carregar();

    if(!lista.length){
      muralLista.innerHTML = '<p class="mural-vazio">Ainda não há avaliações. Seja o primeiro a contar como foi seu atendimento.</p>';
      mediaNota.textContent = '—';
      mediaEstrelas.textContent = '';
      mediaTotal.textContent = 'nenhuma avaliação ainda';
      return;
    }

    const soma = lista.reduce((acc, item) => acc + item.nota, 0);
    const media = soma / lista.length;

    mediaNota.textContent = media.toFixed(1).replace('.', ',');
    mediaEstrelas.textContent = estrelasTexto(Math.round(media));
    mediaTotal.textContent = lista.length === 1
      ? '1 avaliação'
      : lista.length + ' avaliações';

    muralLista.innerHTML = '';

    lista.slice().reverse().forEach(item => {

      const div = document.createElement('div');
      div.className = 'mural-item';

      const nome = document.createElement('strong');
      nome.textContent = item.nome;

      const notaEl = document.createElement('span');
      notaEl.className = 'mural-item-estrelas';
      notaEl.textContent = estrelasTexto(item.nota);

      const topo = document.createElement('div');
      topo.className = 'mural-item-topo';
      topo.appendChild(nome);
      topo.appendChild(notaEl);

      div.appendChild(topo);

      if(item.comentario){
        const p = document.createElement('p');
        p.textContent = item.comentario;
        div.appendChild(p);
      }

      if(item.corretor){
        const corretor = document.createElement('span');
        corretor.className = 'mural-corretor';
        corretor.textContent = 'Corretor: ' + item.corretor;
        div.appendChild(corretor);
      }

      muralLista.appendChild(div);

    });

  }

  form.addEventListener('submit', e => {

    e.preventDefault();

    const nome = document.getElementById('avaliacao-nome').value.trim();
    const comentario = document.getElementById('avaliacao-comentario').value.trim();
    const corretor = document.getElementById('avaliacao-corretor').value;

    if(!nome || nota === 0){
      textoEstrelas.textContent = nota === 0
        ? 'Escolha uma nota antes de enviar'
        : 'Informe seu nome';
      textoEstrelas.style.color = '#c0392b';
      return;
    }

    btn.disabled = true;
    btn.textContent = 'Enviando...';

    setTimeout(() => {

      const lista = carregar();

      lista.push({
        nome: nome,
        nota: nota,
        comentario: comentario,
        corretor: corretor,
        data: new Date().toISOString()
      });

      salvar(lista);
      renderizar();

      form.reset();
      nota = 0;
      pintarEstrelas(0);
      textoEstrelas.textContent = 'Avaliação enviada. Obrigado!';
      textoEstrelas.style.color = '#2e7d32';

      btn.disabled = false;
      btn.textContent = 'Enviar avaliação';

    }, 800);

  });

  renderizar();

})();
