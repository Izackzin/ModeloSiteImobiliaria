(function(){

  const trilha = document.getElementById('carrossel-trilha');
  const janela = document.getElementById('carrossel-janela');
  const btnAnterior = document.getElementById('carrossel-anterior');
  const btnProximo = document.getElementById('carrossel-proximo');
  const indicadores = document.getElementById('carrossel-indicadores');

  if(!trilha) return;

  const cards = Array.from(trilha.children);
  let pagina = 0;
  let porPagina = 3;

  function calcularPorPagina(){
    const largura = window.innerWidth;
    if(largura <= 768) return 1;
    if(largura <= 1100) return 2;
    return 3;
  }

  function totalPaginas(){
    return Math.ceil(cards.length / porPagina);
  }

  function montarIndicadores(){

    indicadores.innerHTML = '';

    for(let i = 0; i < totalPaginas(); i++){

      const botao = document.createElement('button');
      botao.type = 'button';
      botao.setAttribute('aria-label', 'Ir para o grupo ' + (i + 1));
      botao.addEventListener('click', () => irPara(i));

      indicadores.appendChild(botao);

    }

  }

  function atualizar(){

    const deslocamento = pagina * 100;

    trilha.style.transform = 'translateX(-' + deslocamento + '%)';

    btnAnterior.disabled = pagina === 0;
    btnProximo.disabled = pagina >= totalPaginas() - 1;

    Array.from(indicadores.children).forEach((botao, i) => {
      botao.classList.toggle('ativo', i === pagina);
    });

  }

  function irPara(indice){

    const maximo = totalPaginas() - 1;

    pagina = Math.max(0, Math.min(indice, maximo));

    atualizar();

  }

  btnAnterior.addEventListener('click', () => irPara(pagina - 1));
  btnProximo.addEventListener('click', () => irPara(pagina + 1));

  document.addEventListener('keydown', e => {

    if(e.key === 'ArrowLeft') irPara(pagina - 1);
    if(e.key === 'ArrowRight') irPara(pagina + 1);

  });

  let inicioX = 0;
  let arrastando = false;

  janela.addEventListener('pointerdown', e => {
    inicioX = e.clientX;
    arrastando = true;
    janela.classList.add('arrastando');
  });

  janela.addEventListener('pointerup', e => {

    if(!arrastando) return;

    const distancia = e.clientX - inicioX;

    if(Math.abs(distancia) > 60){
      distancia < 0 ? irPara(pagina + 1) : irPara(pagina - 1);
    }

    arrastando = false;
    janela.classList.remove('arrastando');

  });

  janela.addEventListener('pointerleave', () => {
    arrastando = false;
    janela.classList.remove('arrastando');
  });

  window.addEventListener('resize', () => {

    const novo = calcularPorPagina();

    if(novo !== porPagina){
      porPagina = novo;
      pagina = 0;
      montarIndicadores();
      atualizar();
    }

  });

  porPagina = calcularPorPagina();
  montarIndicadores();
  atualizar();

  const pontos = document.querySelectorAll('.nav-ponto');
  const secoes = ['topo', 'sobre', 'imoveis', 'avaliacoes', 'contato'];

  function atualizarPontos(){

    let atual = 'topo';

    secoes.forEach(id => {

      const el = document.getElementById(id);

      if(el && el.getBoundingClientRect().top <= window.innerHeight * 0.4){
        atual = id;
      }

    });

    pontos.forEach(ponto => {
      ponto.classList.toggle('ativo', ponto.dataset.secao === atual);
    });

  }

  window.addEventListener('scroll', atualizarPontos);
  atualizarPontos();

})();
